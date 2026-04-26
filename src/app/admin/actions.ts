"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import prisma from "~/lib/prisma";

type MarketplaceKey = "ml" | "olx" | "whatsapp";

class ActionError extends Error {}

const phoneField = z.preprocess(
	v => (typeof v === "string" ? v.replace(/\D/g, "") : ""),
	z
		.string()
		.refine(v => v === "" || v.length === 11, "Telefone deve ter 11 dígitos (DDD + número)")
		.transform(v => (v ? `55${v}` : null)),
);

const PersonSchema = z.object({
	name: z.string().trim().min(1, "Nome é obrigatório"),
	phoneNumber: phoneField,
});

const ProductSchema = z.object({
	description: z
		.string()
		.trim()
		.transform(v => v || null),
	hidden: z.preprocess(v => v === "on", z.boolean()),
	images: z.preprocess(Number, z.number().int().min(0, "Número de imagens inválido")),
	name: z.string().trim().min(1, "Nome é obrigatório"),
	negotiable: z.preprocess(v => v === "on", z.boolean()),
	ownerId: z.string().min(1, "Dono é obrigatório"),
	price: z.preprocess(Number, z.number().min(0, "Preço inválido")),
	warning: z
		.string()
		.trim()
		.transform(v => v || null),
});

async function parseProductForm(formData: FormData) {
	const data = ProductSchema.parse({
		description: formData.get("description") ?? "",
		hidden: formData.get("hidden"),
		images: formData.get("images"),
		name: formData.get("name") ?? "",
		negotiable: formData.get("negotiable"),
		ownerId: formData.get("ownerId") ?? "",
		price: formData.get("price"),
		warning: formData.get("warning") ?? "",
	});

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

	return { ...data, urls };
}

type ActionResult = { error: string } | undefined;

function actionError(e: unknown): { error: string } {
	if (e instanceof z.ZodError) return { error: e.issues[0].message };
	if (e instanceof ActionError) return { error: e.message };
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
		const { name, phoneNumber } = PersonSchema.parse({
			name: formData.get("name"),
			phoneNumber: formData.get("phoneNumber"),
		});

		await prisma.person.create({ data: { name, phoneNumber } });
		revalidateAdmin();
		revalidatePath("/");
	} catch (e) {
		return actionError(e);
	}
}

export async function updatePerson(id: string, formData: FormData): Promise<ActionResult> {
	try {
		const { name, phoneNumber } = PersonSchema.parse({
			name: formData.get("name"),
			phoneNumber: formData.get("phoneNumber"),
		});

		await prisma.person.update({ data: { name, phoneNumber }, where: { id } });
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
		const { urls, ...data } = await parseProductForm(formData);
		const agg = await prisma.product.aggregate({ _max: { order: true } });
		const order = (agg._max.order ?? -1) + 1;

		await prisma.product.create({
			data: { ...data, order, urls: { create: urls } },
		});
		revalidateAdmin();
		revalidatePath("/");
	} catch (e) {
		return actionError(e);
	}
}

export async function updateProduct(id: string, formData: FormData): Promise<ActionResult> {
	try {
		const { urls, ...data } = await parseProductForm(formData);

		await prisma.$transaction([
			prisma.productMarketplace.deleteMany({ where: { productId: id } }),
			prisma.product.update({
				data: { ...data, urls: { create: urls } },
				where: { id },
			}),
		]);
		revalidateAdmin();
		revalidatePath("/");
	} catch (e) {
		return actionError(e);
	}
}

export async function deleteProduct(id: string) {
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
