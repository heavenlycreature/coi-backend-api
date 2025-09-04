/*
  Warnings:

  - You are about to drop the column `slug` on the `main-event` table. All the data in the column will be lost.
  - Added the required column `subtitle` to the `main-event` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `main-event_slug_key` ON `main-event`;

-- AlterTable
ALTER TABLE `main-event` DROP COLUMN `slug`,
    ADD COLUMN `subtitle` TEXT NOT NULL;
