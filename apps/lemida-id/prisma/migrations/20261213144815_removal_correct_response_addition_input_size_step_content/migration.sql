/*
  Warnings:

  - You are about to drop the column `correct_response` on the `step_content` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "step_content" DROP COLUMN "correct_response",
ADD COLUMN     "input_size" TEXT,
ADD COLUMN     "label" TEXT;
