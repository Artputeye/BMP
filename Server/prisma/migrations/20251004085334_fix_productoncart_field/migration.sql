/*
  Warnings:

  - You are about to drop the column `producId` on the `productoncart` table. All the data in the column will be lost.
  - Added the required column `orderedById` to the `productOnCart` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `productoncart` DROP FOREIGN KEY `productOnCart_producId_fkey`;

-- DropIndex
DROP INDEX `productOnCart_producId_fkey` ON `productoncart`;

-- AlterTable
ALTER TABLE `product` MODIFY `name` VARCHAR(191) NULL,
    MODIFY `title` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `productoncart` DROP COLUMN `producId`,
    ADD COLUMN `orderedById` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `productOnCart` ADD CONSTRAINT `productOnCart_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Product`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productOnCart` ADD CONSTRAINT `productOnCart_orderedById_fkey` FOREIGN KEY (`orderedById`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
