ALTER TABLE "Product" DROP CONSTRAINT "Product_personId_fkey";

ALTER TABLE "Product" ADD COLUMN "ownerId" UUID;
UPDATE "Product" SET "ownerId" = "personId";
ALTER TABLE "Product" DROP COLUMN "personId",
ALTER COLUMN "ownerId" SET NOT NULL;

ALTER TABLE "Product" ADD CONSTRAINT "Product_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "Person"("id") ON DELETE CASCADE ON UPDATE CASCADE;
