-- DropIndex
DROP INDEX "Course_institution_id_key";

-- CreateTable
CREATE TABLE "CourseItems" (
    "id" TEXT NOT NULL,
    "phase" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "course_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CourseItems_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CourseItems_course_id_idx" ON "CourseItems"("course_id");

-- AddForeignKey
ALTER TABLE "CourseItems" ADD CONSTRAINT "CourseItems_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "Course"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
