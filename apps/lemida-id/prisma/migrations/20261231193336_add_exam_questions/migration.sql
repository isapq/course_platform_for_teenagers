-- CreateTable
CREATE TABLE "exam_questions" (
    "id" TEXT NOT NULL,
    "course_exam_id" TEXT NOT NULL,
    "question_title" TEXT NOT NULL,
    "description" TEXT,
    "options" TEXT[],
    "correct_answer" TEXT NOT NULL,
    "tab" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exam_questions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "exam_questions_course_exam_id_tab_idx" ON "exam_questions"("course_exam_id", "tab");

-- AddForeignKey
ALTER TABLE "exam_questions" ADD CONSTRAINT "exam_questions_course_exam_id_fkey" FOREIGN KEY ("course_exam_id") REFERENCES "course_exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;
