import { ExamQuestionService } from "../services/examQuestion.service.js";
import { Request, Response } from "express";

export class ExamQuestionController {
    private examQuestionService = new ExamQuestionService();

    async findByCourseExamId(req: Request, res: Response) {
        try {
            const { course_exam_id } = req.query;

            const examQuestions = await this.examQuestionService.findByCourseExamId(
                course_exam_id as string
            );

            return res.status(200).json(examQuestions);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(400).json({
                    message: error.message
                });
            }

            return res.status(500).json({
                message: "Erro interno do servidor."
            });
        }
    }
}
