-- AlterTable
ALTER TABLE "Steps" ADD COLUMN     "course_id" TEXT;

-- CreateIndex
CREATE INDEX "Steps_course_id_idx" ON "Steps"("course_id");
