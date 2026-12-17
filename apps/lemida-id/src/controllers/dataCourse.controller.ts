import { DataCourseService } from "../services/dataCourse.service.js";
import { Request, Response } from "express";

export class DataCourseController {

    private dataCourseService = new DataCourseService();

    async findDataCourse(req: Request, res: Response) {

        const { course_id } = req.query;

        if (typeof course_id !== "string" || !course_id.trim()) {
            return res.status(400).json({
                message: "O course_id é obrigatório."
            });
        }

        try {
            const dataCourse = await this.dataCourseService.findDataCourse(course_id);

            return res.status(200).json(dataCourse);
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