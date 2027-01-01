-- CreateTable
CREATE TABLE "exam_answers" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "exam_question_id" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exam_answers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "exam_answers_exam_question_id_idx" ON "exam_answers"("exam_question_id");

-- CreateIndex
CREATE UNIQUE INDEX "exam_answers_user_id_exam_question_id_key" ON "exam_answers"("user_id", "exam_question_id");

-- AddForeignKey
ALTER TABLE "exam_answers" ADD CONSTRAINT "exam_answers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_answers" ADD CONSTRAINT "exam_answers_exam_question_id_fkey" FOREIGN KEY ("exam_question_id") REFERENCES "exam_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;
