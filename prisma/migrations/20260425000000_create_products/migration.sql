-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Product" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "hidden" BOOLEAN NOT NULL DEFAULT false,
    "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "negotiable" BOOLEAN NOT NULL DEFAULT false,
    "price" INTEGER NOT NULL,
    "urls" JSONB,
    "warning" TEXT,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

