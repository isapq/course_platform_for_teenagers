import prisma from "../lib/prisma.js";
import { CreateExamAnswer } from "../dtos/create-examAnswer.dto.js";

export class ExamAnswerRepository {
    async saveExamAnswer(data: CreateExamAnswer) {
        return prisma.examAnswer.upsert({
            where: {
                user_id_exam_question_id: {
                    user_id: data.user_id,
                    exam_question_id: data.exam_question_id,
                }
            },
            create: {
                user_id: data.user_id,
                exam_question_id: data.exam_question_id,
                answer: data.answer,
            },
            update: {
                answer: data.answer,
            }
        })
    }

    async findByUserAndExam(user_id: string, course_exam_id: string) {
        return prisma.examAnswer.findMany({
            where: {
                user_id,
                exam_question: {
                    course_exam_id,
                }
            },
            select: {
                exam_question_id: true,
                answer: true,
            }
        })
    }
}
