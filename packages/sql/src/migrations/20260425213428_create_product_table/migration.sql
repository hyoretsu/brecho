-- CreateEnum
CREATE TYPE "Marketplace" AS ENUM ('ml', 'olx', 'whatsapp');

-- CreateTable
CREATE TABLE "Product" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "hidden" BOOLEAN NOT NULL DEFAULT false,
    "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "negotiable" BOOLEAN NOT NULL DEFAULT false,
    "price" SMALLINT NOT NULL,
    "warning" TEXT,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductMarketplace" (
    "productId" UUID NOT NULL,
    "marketplace" "Marketplace" NOT NULL,
    "url" TEXT NOT NULL,

    CONSTRAINT "ProductMarketplace_pkey" PRIMARY KEY ("productId","marketplace")
);

-- AddForeignKey
ALTER TABLE "ProductMarketplace" ADD CONSTRAINT "ProductMarketplace_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
