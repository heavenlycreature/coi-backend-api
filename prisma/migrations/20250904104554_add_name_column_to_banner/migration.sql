/*
  Warnings:

  - Added the required column `name` to the `banner-sponsor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `banner-sponsor` ADD COLUMN `name` VARCHAR(120) NOT NULL;
