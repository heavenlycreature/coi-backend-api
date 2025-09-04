/*
  Warnings:

  - Added the required column `form_url` to the `event-scheduled` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `event-scheduled` ADD COLUMN `form_url` TEXT NOT NULL;
