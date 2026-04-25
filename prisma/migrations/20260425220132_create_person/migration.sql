-- CreateTable
CREATE TABLE "Person" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "phoneNumber" CHAR(13) NOT NULL,

    CONSTRAINT "Person_pkey" PRIMARY KEY ("id")
);
