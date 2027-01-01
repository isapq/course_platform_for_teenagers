-- CreateTable
CREATE TABLE "course_exam" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "course_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "course_exam_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "course_exam_course_id_idx" ON "course_exam"("course_id");

-- AddForeignKey
ALTER TABLE "course_exam" ADD CONSTRAINT "course_exam_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "course"("id") ON DELETE CASCADE ON UPDATE CASCADE;
