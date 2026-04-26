import type { Prisma } from "./generated/prisma/browser";

export * from "./generated/prisma/browser";

export type Product = Prisma.ProductGetPayload<{
	include: {
		owner: true;
		urls: {
			omit: {
				productId: true;
			};
		};
	};
}>;
