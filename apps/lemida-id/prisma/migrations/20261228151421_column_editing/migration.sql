/*
  Warnings:

  - You are about to drop the column `is_finish_step` on the `step_progress` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "step_progress" DROP COLUMN "is_finish_step";

-- AlterTable
ALTER TABLE "steps" ADD COLUMN     "is_finish_step" BOOLEAN;
