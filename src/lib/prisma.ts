import { PrismaPg } from "@prisma/adapter-pg";
import { type Prisma, PrismaClient } from "./generated/prisma/client";

const globalForPrisma = global as unknown as {
	prisma: PrismaClient;
};

const adapter = new PrismaPg({
	connectionString: process.env.DATABASE_URL,
});

const prisma =
	globalForPrisma.prisma ||
	new PrismaClient({
		adapter,
	});

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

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

export default prisma;
