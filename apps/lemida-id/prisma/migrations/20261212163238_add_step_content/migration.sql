
-- Renomeia as tabelas existentes, preservando os dados e as relações.
ALTER TABLE "User" RENAME TO "user";
ALTER TABLE "Course" RENAME TO "course";
ALTER TABLE "CourseItems" RENAME TO "course_items";
ALTER TABLE "Steps" RENAME TO "steps";
ALTER TABLE "UserAccessesCode" RENAME TO "user_accesses_code";
ALTER TABLE "UserCourse" RENAME TO "user_course";

-- Cria o tipo dos conteúdos das etapas.
CREATE TYPE "StepContentType" AS ENUM (
    'reading',
    'writing',
    'video',
    'image',
    'check',
    'spacing'
);

-- Cria a nova tabela de conteúdos.
CREATE TABLE "step_content" (
    "id" TEXT NOT NULL,
    "step_id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "content" TEXT,
    "type" "StepContentType" NOT NULL,
    "index_tab" INTEGER NOT NULL DEFAULT 1,
    "order" INTEGER NOT NULL,
    "correct_response" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "step_content_pkey" PRIMARY KEY ("id")
);

-- Cria o índice para consultar os conteúdos na ordem correta.
CREATE INDEX "step_content_step_id_index_tab_order_idx"
ON "step_content" ("step_id", "index_tab", "order");

-- Relaciona os conteúdos às etapas.
ALTER TABLE "step_content"
ADD CONSTRAINT "step_content_step_id_fkey"
FOREIGN KEY ("step_id")
REFERENCES "steps" ("id")
ON DELETE CASCADE
ON UPDATE CASCADE;
