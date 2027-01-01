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

    async selectLastStepProgress(req: Request, res: Response) {

        const { 
            user_id
        } = req.query;

        try {
            const stepProgress = await this.stepProgressService.findLastStepProgress(user_id as string);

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

    async getStepsProgress(req: Request, res: Response) {

        const { 
            user_id
        } = req.query;

        try {
            const stepProgress = await this.stepProgressService.getStepsProgress(user_id as string);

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