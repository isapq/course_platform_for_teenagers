-- AlterTable
ALTER TABLE "course" RENAME CONSTRAINT "Course_pkey" TO "course_pkey";

-- AlterTable
ALTER TABLE "course_items" RENAME CONSTRAINT "CourseItems_pkey" TO "course_items_pkey";

-- AlterTable
ALTER TABLE "steps" RENAME CONSTRAINT "Steps_pkey" TO "steps_pkey";

-- AlterTable
ALTER TABLE "user" RENAME CONSTRAINT "User_pkey" TO "user_pkey";

-- AlterTable
ALTER TABLE "user_accesses_code" RENAME CONSTRAINT "UserAccessesCode_pkey" TO "user_accesses_code_pkey";

-- AlterTable
ALTER TABLE "user_course" RENAME CONSTRAINT "UserCourse_pkey" TO "user_course_pkey";

-- RenameForeignKey
ALTER TABLE "course" RENAME CONSTRAINT "Course_institution_id_fkey" TO "course_institution_id_fkey";

-- RenameForeignKey
ALTER TABLE "course_items" RENAME CONSTRAINT "CourseItems_course_id_fkey" TO "course_items_course_id_fkey";

-- RenameForeignKey
ALTER TABLE "steps" RENAME CONSTRAINT "Steps_course_item_id_fkey" TO "steps_course_item_id_fkey";

-- RenameForeignKey
ALTER TABLE "user_accesses_code" RENAME CONSTRAINT "UserAccessesCode_user_id_fkey" TO "user_accesses_code_user_id_fkey";

-- RenameForeignKey
ALTER TABLE "user_course" RENAME CONSTRAINT "UserCourse_course_id_fkey" TO "user_course_course_id_fkey";

-- RenameForeignKey
ALTER TABLE "user_course" RENAME CONSTRAINT "UserCourse_user_id_fkey" TO "user_course_user_id_fkey";

-- RenameIndex
ALTER INDEX "Course_institution_id_idx" RENAME TO "course_institution_id_idx";

-- RenameIndex
ALTER INDEX "CourseItems_course_id_idx" RENAME TO "course_items_course_id_idx";

-- RenameIndex
ALTER INDEX "Steps_course_id_idx" RENAME TO "steps_course_id_idx";

-- RenameIndex
ALTER INDEX "Steps_course_item_id_idx" RENAME TO "steps_course_item_id_idx";

-- RenameIndex
ALTER INDEX "User_email_key" RENAME TO "user_email_key";

-- RenameIndex
ALTER INDEX "UserAccessesCode_user_id_idx" RENAME TO "user_accesses_code_user_id_idx";

-- RenameIndex
ALTER INDEX "UserCourse_course_id_idx" RENAME TO "user_course_course_id_idx";

-- RenameIndex
ALTER INDEX "UserCourse_user_id_course_id_key" RENAME TO "user_course_user_id_course_id_key";

-- RenameIndex
ALTER INDEX "UserCourse_user_id_idx" RENAME TO "user_course_user_id_idx";
