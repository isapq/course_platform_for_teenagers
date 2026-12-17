-- CreateTable
CREATE TABLE "Steps" (
    "id" TEXT NOT NULL,
    "course_item_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "route" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Steps_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Steps_course_item_id_idx" ON "Steps"("course_item_id");

-- AddForeignKey
ALTER TABLE "Steps" ADD CONSTRAINT "Steps_course_item_id_fkey" FOREIGN KEY ("course_item_id") REFERENCES "CourseItems"("id") ON DELETE CASCADE ON UPDATE CASCADE;
