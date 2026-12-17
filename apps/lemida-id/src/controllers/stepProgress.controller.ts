import { StepProgressService } from "../services/stepProgress.service.js";
import { Request, Response } from "express";

export class StepProgressController {

    private stepProgressService = new StepProgressService();

    async createStepProgress(req: Request, res: Response) {

        const stepProgressData = req.body;

        try {
            const newStepProgress = await this.stepProgressService.createStepProgress(
                stepProgressData
            );

            return res.status(200).json(newStepProgress);
        } catch (error) {
            const message = error instanceof Error
                ? error.message
                : "Erro interno do servidor.";

            return res.status(400).json({
                message
            });
        }
    }

    async selectStepProgress(req: Request, res: Response) {

        const { 
            step_id,
            user_id
        } = req.query;

        try {
            const stepProgress = await this.stepProgressService.findStepProgress({
                step_id,
                user_id
            });

            return res.status(200).json(stepProgress);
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