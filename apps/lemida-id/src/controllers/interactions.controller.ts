import { InteractionsService } from "../services/interactions.service.js";
import { Request, Response } from "express";

export class InteractionsController {

    private interactionsService = new InteractionsService();

    async createInteraction(req: Request, res: Response) {

        const { 
            step_id, 
            user_id,
            action
        } = req.body;

        try {
            const newInteraction = await this.interactionsService.createInteraction(
                step_id,
                user_id,
                action
            );

            return res.status(200).json(newInteraction);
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