import { CourseExamService } from "../services/courseExam.service.js";
import { Request, Response } from "express";

export class CourseExamController {
    private courseExamService = new CourseExamService();

    async findByCourseId(req: Request, res: Response) {
        try {
            const { course_id } = req.query;

            const courseExams = await this.courseExamService.findByCourseId(course_id as string);

            return res.status(200).json(courseExams);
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
