import { StepContentService } from "../services/stepContent.service.js";
import { Request, Response } from "express";

export class StepContentController {

    private stepContentService = new StepContentService();

    async findStepContent(req: Request, res: Response) {

        const { step_id } = req.query;

        if (typeof step_id !== "string" || !step_id.trim()) {
            return res.status(400).json({
                message: "O step_id é obrigatório."
            });
        }

        try {
            const dataStepContent = await this.stepContentService.findStepContent(step_id);

            return res.status(200).json(dataStepContent);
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