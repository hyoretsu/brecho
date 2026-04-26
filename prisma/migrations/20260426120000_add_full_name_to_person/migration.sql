ALTER TABLE "Person" ADD COLUMN "fullName" TEXT;

UPDATE "Person" SET "fullName" = "name";

ALTER TABLE "Person" ALTER COLUMN "fullName" SET NOT NULL;
