import type { Product } from "~/types";
import { prisma } from "./prisma";

export async function getProducts(): Promise<Product[]> {
	const products = await prisma.product.findMany({
		orderBy: {
			name: "asc",
		},
	});

	return products.map(product => ({
		description: product.description ?? undefined,
		hidden: product.hidden,
		id: product.id,
		images: product.images,
		name: product.name,
		negotiable: product.negotiable,
		price: product.price,
		urls:
			product.urls && typeof product.urls === "object" && !Array.isArray(product.urls)
				? (product.urls as Product["urls"])
				: undefined,
		warning: product.warning ?? undefined,
	}));
}
