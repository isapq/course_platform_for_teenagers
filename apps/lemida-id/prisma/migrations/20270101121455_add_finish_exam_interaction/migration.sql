-- AlterEnum
ALTER TYPE "ActionType" ADD VALUE 'finish_exam';

-- AlterTable
ALTER TABLE "interactions" ADD COLUMN     "course_exam_id" TEXT,
ADD COLUMN     "course_id" TEXT,
ALTER COLUMN "step_id" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "interactions_user_id_action_course_id_idx" ON "interactions"("user_id", "action", "course_id");

-- CreateIndex
CREATE INDEX "interactions_user_id_action_course_exam_id_idx" ON "interactions"("user_id", "action", "course_exam_id");

-- AddForeignKey
ALTER TABLE "interactions" ADD CONSTRAINT "interactions_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interactions" ADD CONSTRAINT "interactions_course_exam_id_fkey" FOREIGN KEY ("course_exam_id") REFERENCES "course_exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;
