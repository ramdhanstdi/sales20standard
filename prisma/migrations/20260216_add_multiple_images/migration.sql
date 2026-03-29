-- AlterTable
ALTER TABLE "Car" DROP COLUMN "imageUrl",
ADD COLUMN     "images" TEXT[];
