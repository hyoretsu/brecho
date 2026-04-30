"use server";

import { randomUUID } from "node:crypto";
import { range } from "es-toolkit";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { purgeProductCdnCache } from "~/lib/cloudflare";
import { encodeAvif } from "~/lib/images";
import prisma from "~/lib/prisma";
import {
	client,
	deleteProductImages,
	productImageKey,
	readProductImage,
	uploadProductImage,
} from "~/lib/storage";

type MarketplaceKey = "ml" | "olx" | "whatsapp";

class ActionError extends Error {}

type OrderedProductImage =
	| {
			fileIndex: number;
			type: "new";
	  }
	| {
			imageNumber: number;
			type: "current";
	  };

const phoneField = z.preprocess(
	v => (typeof v === "string" ? v.replace(/\D/g, "") : ""),
	z
		.string()
		.refine(v => v === "" || v.length === 11, "Telefone deve ter 11 dígitos (DDD + número)")
		.transform(v => (v ? `55${v}` : null)),
);

const PersonSchema = z.object({
	lastName: z.string().trim().min(1, "Sobrenome é obrigatório"),
	name: z.string().trim().min(1, "Nome é obrigatório"),
	phoneNumber: phoneField,
});

const ProductSchema = z.object({
	description: z
		.string()
		.trim()
		.transform(v => v || null),
	hidden: z.preprocess(v => v === "on", z.boolean()),
	name: z.string().trim().min(1, "Nome é obrigatório"),
	negotiable: z.preprocess(v => v === "on", z.boolean()),
	ownerId: z.string().min(1, "Dono é obrigatório"),
	price: z.preprocess(Number, z.number().min(0, "Preço inválido")),
	sold: z.preprocess(v => v === "on", z.boolean()),
	warning: z
		.string()
		.trim()
		.transform(v => v || null),
});

function parseProductImageFiles(formData: FormData) {
	const files = formData
		.getAll("imageFiles")
		.filter((file): file is File => file instanceof File && file.size > 0);

	for (const file of files) {
		if (!file.type.startsWith("image/")) {
			throw new ActionError("Envie apenas arquivos de imagem.");
		}
	}

	return files;
}

async function uploadProductImages(productId: string, imageFiles: File[]) {
	await Promise.all(
		imageFiles.map(async (file, index) => {
			const body = await encodeAvif(file);
			await uploadProductImage({
				body,
				imageNumber: index + 1,
				productId,
			});
		}),
	);
}

function parseRemovedImageNumbers(formData: FormData, currentImageCount: number) {
	const removedNumbers = formData
		.getAll("removedImageNumbers")
		.map(Number)
		.filter(Number.isInteger)
		.filter(imageNumber => imageNumber >= 1 && imageNumber <= currentImageCount);

	return [...new Set(removedNumbers)].sort((a, b) => a - b);
}

function parseProductImageOrder(
	formData: FormData,
	{
		currentImageCount,
		imageFileCount,
		removedImageNumbers,
	}: { currentImageCount: number; imageFileCount: number; removedImageNumbers: number[] },
) {
	const values = formData.getAll("imageOrder").filter((value): value is string => typeof value === "string");
	const removed = new Set(removedImageNumbers);
	const seenCurrentImages = new Set<number>();
	const orderedImages: OrderedProductImage[] = [];
	let nextFileIndex = 0;

	for (const value of values) {
		if (value === "new") {
			if (nextFileIndex < imageFileCount) {
				orderedImages.push({ fileIndex: nextFileIndex, type: "new" });
				nextFileIndex++;
			}
			continue;
		}

		const currentMatch = /^current:(\d+)$/.exec(value);
		if (!currentMatch) continue;

		const imageNumber = Number(currentMatch[1]);
		if (
			imageNumber < 1 ||
			imageNumber > currentImageCount ||
			removed.has(imageNumber) ||
			seenCurrentImages.has(imageNumber)
		) {
			continue;
		}

		seenCurrentImages.add(imageNumber);
		orderedImages.push({ imageNumber, type: "current" });
	}

	for (let imageNumber = 1; imageNumber <= currentImageCount; imageNumber++) {
		if (!removed.has(imageNumber) && !seenCurrentImages.has(imageNumber)) {
			orderedImages.push({ imageNumber, type: "current" });
		}
	}

	while (nextFileIndex < imageFileCount) {
		orderedImages.push({ fileIndex: nextFileIndex, type: "new" });
		nextFileIndex++;
	}

	return orderedImages;
}

async function rewriteProductImages(
	productId: string,
	currentImageCount: number,
	orderedImages: OrderedProductImage[],
	imageFiles: File[],
) {
	const currentImageBodies = new Map<number, Uint8Array>();
	const currentImageNumbers = orderedImages.flatMap(image =>
		image.type === "current" ? [image.imageNumber] : [],
	);

	await Promise.all(
		[...new Set(currentImageNumbers)].map(async imageNumber => {
			const body = await readProductImage(productId, imageNumber);
			currentImageBodies.set(imageNumber, body);
		}),
	);

	for (const [index, image] of orderedImages.entries()) {
		const imageNumber = index + 1;

		if (image.type === "current") {
			if (image.imageNumber === imageNumber) continue;

			const body = currentImageBodies.get(image.imageNumber);
			if (!body) throw new ActionError("Não foi possível reordenar as imagens.");

			await uploadProductImage({
				body,
				imageNumber,
				productId,
			});
			continue;
		}

		const imageFile = imageFiles[image.fileIndex];
		if (!imageFile) throw new ActionError("Não foi possível ordenar as novas imagens.");

		const body = await encodeAvif(imageFile);
		await uploadProductImage({
			body,
			imageNumber,
			productId,
		});
	}

	await Promise.all(
		range(Math.max(0, currentImageCount - orderedImages.length)).map((_, index) =>
			client.delete(productImageKey(productId, orderedImages.length + index + 1)),
		),
	);
}

async function parseProductForm(
	formData: FormData,
	{ currentImageCount }: { currentImageCount?: number } = {},
) {
	const data = ProductSchema.parse({
		description: formData.get("description") ?? "",
		hidden: formData.get("hidden"),
		name: formData.get("name") ?? "",
		negotiable: formData.get("negotiable"),
		ownerId: formData.get("ownerId") ?? "",
		price: formData.get("price"),
		sold: formData.get("sold"),
		warning: formData.get("warning") ?? "",
	});
	const imageFiles = parseProductImageFiles(formData);
	const images = (currentImageCount ?? 0) + imageFiles.length;

	const urls: { marketplace: MarketplaceKey; url: string | null }[] = [];
	for (const key of ["ml", "olx"] as const) {
		const url = (formData.get(`${key}_url`) as string | null)?.trim() || null;
		if (url !== null) urls.push({ marketplace: key, url });
	}

	if (formData.get("whatsapp_enabled") === "on") {
		const owner = await prisma.person.findUnique({
			select: {
				phoneNumber: true,
			},
			where: {
				id: data.ownerId,
			},
		});

		if (!owner?.phoneNumber) {
			throw new ActionError("O dono precisa ter celular para incluir WhatsApp.");
		}

		urls.push({
			marketplace: "whatsapp",
			url: null,
		});
	}

	return { ...data, imageFiles, images, urls };
}

type ActionResult = { error: string } | undefined;

function actionError(e: unknown): { error: string } {
	if (e instanceof z.ZodError) return { error: e.issues[0].message };
	if (e instanceof ActionError) return { error: e.message };
	console.error("[admin action] Unexpected error", e);
	return { error: "Erro inesperado. Tente novamente." };
}

function revalidateAdmin() {
	revalidatePath("/admin");
	revalidatePath("/admin/products");
	revalidatePath("/admin/people");
}

// === Persons ===

export async function createPerson(formData: FormData): Promise<ActionResult> {
	try {
		const { lastName, name, phoneNumber } = PersonSchema.parse({
			lastName: formData.get("lastName"),
			name: formData.get("name"),
			phoneNumber: formData.get("phoneNumber"),
		});
		const fullName = `${name} ${lastName}`;

		await prisma.person.create({ data: { fullName, name, phoneNumber } });
		revalidateAdmin();
		revalidatePath("/");
	} catch (e) {
		return actionError(e);
	}
}

export async function updatePerson(id: string, formData: FormData): Promise<ActionResult> {
	try {
		const { lastName, name, phoneNumber } = PersonSchema.parse({
			lastName: formData.get("lastName"),
			name: formData.get("name"),
			phoneNumber: formData.get("phoneNumber"),
		});
		const fullName = `${name} ${lastName}`;

		await prisma.person.update({ data: { fullName, name, phoneNumber }, where: { id } });
		revalidateAdmin();
	} catch (e) {
		return actionError(e);
	}
}

export async function deletePerson(id: string) {
	await prisma.person.delete({ where: { id } });
	revalidateAdmin();
	revalidatePath("/");
}

// === Products ===

export async function createProduct(formData: FormData): Promise<ActionResult> {
	try {
		const { imageFiles, urls, ...data } = await parseProductForm(formData);
		const agg = await prisma.product.aggregate({ _max: { order: true } });
		const id = randomUUID();
		const order = (agg._max.order ?? -1) + 1;

		await uploadProductImages(id, imageFiles);
		await prisma.product.create({
			data: { ...data, id, order, urls: { create: urls } },
		});
		revalidateAdmin();
		revalidatePath("/");
	} catch (e) {
		return actionError(e);
	}
}

export async function updateProduct(id: string, formData: FormData): Promise<ActionResult> {
	try {
		const currentProduct = await prisma.product.findUnique({
			select: {
				images: true,
			},
			where: {
				id,
			},
		});

		if (!currentProduct) {
			throw new ActionError("Produto não encontrado.");
		}

		const { imageFiles, urls, ...data } = await parseProductForm(formData, {
			currentImageCount: currentProduct.images,
		});
		const removedImageNumbers = parseRemovedImageNumbers(formData, currentProduct.images);
		const orderedImages = parseProductImageOrder(formData, {
			currentImageCount: currentProduct.images,
			imageFileCount: imageFiles.length,
			removedImageNumbers,
		});
		const finalImageCount = orderedImages.length;

		await rewriteProductImages(id, currentProduct.images, orderedImages, imageFiles);

		await prisma.$transaction([
			prisma.productMarketplace.deleteMany({ where: { productId: id } }),
			prisma.product.update({
				data: { ...data, images: finalImageCount, urls: { create: urls } },
				where: { id },
			}),
		]);
		revalidateAdmin();
		revalidatePath("/");
		try {
			await purgeProductCdnCache(id);
		} catch (error) {
			console.warn(`[admin action] Failed to purge Cloudflare cache for product ${id}`, error);
		}
	} catch (e) {
		return actionError(e);
	}
}

export async function deleteProduct(id: string) {
	const product = await prisma.product.findUnique({
		select: {
			id: true,
		},
		where: {
			id,
		},
	});

	if (!product) {
		throw new ActionError("Produto não encontrado.");
	}

	await deleteProductImages(id);
	await prisma.product.delete({ where: { id } });
	revalidateAdmin();
	revalidatePath("/");
}

export async function reorderProducts(orderedIds: string[]) {
	await prisma.$transaction(
		orderedIds.map((id, index) => prisma.product.update({ data: { order: index }, where: { id } })),
	);
	revalidateAdmin();
	revalidatePath("/");
}
