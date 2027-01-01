/*
  Warnings:

  - Added the required column `course_id` to the `institution_codes` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "institution_codes" ADD COLUMN     "course_id" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "institution_codes_course_id_idx" ON "institution_codes"("course_id");

-- AddForeignKey
ALTER TABLE "institution_codes" ADD CONSTRAINT "institution_codes_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "course"("id") ON DELETE CASCADE ON UPDATE CASCADE;
