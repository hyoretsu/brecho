import { PrismaPg } from "@prisma/adapter-pg";
import type { PrismaClient } from "./generated/prisma/client";

const env = globalThis.process?.env;

const databaseUrl = env?.DATABASE_URL;
if (!databaseUrl) {
	throw new Error("DATABASE_URL is required for Prisma adapter");
}

export const adapter = new PrismaPg({
	connectionString: databaseUrl,
});

export type PrismaClientInstance = InstanceType<typeof PrismaClient>;

export * from "./generated/prisma/client";
