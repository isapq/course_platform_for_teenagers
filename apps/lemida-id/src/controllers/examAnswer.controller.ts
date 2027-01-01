import { ExamAnswerService } from "../services/examAnswer.service.js";
import { Request, Response } from "express";

export class ExamAnswerController {
    private examAnswerService = new ExamAnswerService();

    async saveExamAnswer(req: Request, res: Response) {
        try {
            const examAnswer = await this.examAnswerService.saveExamAnswer(req.body);

            return res.status(200).json(examAnswer);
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

    async findExamScore(req: Request, res: Response) {
        try {
            const { user_id, course_exam_id } = req.query;

            const examScore = await this.examAnswerService.findExamScore(
                user_id as string,
                course_exam_id as string
            );

            return res.status(200).json(examScore);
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
