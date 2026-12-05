-- CreateTable
CREATE TABLE "Gerai" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "wilayah" TEXT NOT NULL,
    "ongkir" INTEGER NOT NULL,
    "tersedia" BOOLEAN NOT NULL DEFAULT true,
    "alamat" TEXT NOT NULL,

    CONSTRAINT "Gerai_pkey" PRIMARY KEY ("id")
);
