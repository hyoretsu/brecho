-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "personId" UUID;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_personId_fkey" FOREIGN KEY ("personId") REFERENCES "Person"("id") ON DELETE CASCADE ON UPDATE CASCADE;
