import prisma from "../lib/prisma.js";

export class ExamQuestionRepository {
    // O correct_answer fica de fora para o aluno não ver a resposta pelo navegador
    async findByCourseExamId(course_exam_id: string) {
        return prisma.examQuestion.findMany({
            where: {
                course_exam_id,
            },
            select: {
                id: true,
                course_exam_id: true,
                question_title: true,
                description: true,
                options: true,
                tab: true,
            },
            orderBy: {
                tab: "asc"
            }
        })
    }

    async findById(id: string) {
        return prisma.examQuestion.findUnique({
            where: {
                id,
            },
            select: {
                id: true,
                course_exam_id: true,
                options: true,
            }
        })
    }

    // Uso interno para corrigir a prova: não retornar ao front
    async findCorrectAnswers(course_exam_id: string) {
        return prisma.examQuestion.findMany({
            where: {
                course_exam_id,
            },
            select: {
                id: true,
                correct_answer: true,
            }
        })
    }
}
