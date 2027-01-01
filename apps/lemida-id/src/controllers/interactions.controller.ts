import { InteractionsService } from "../services/interactions.service.js";
import { ActionType } from "@prisma/client";
import { Request, Response } from "express";

export class InteractionsController {

    private interactionsService = new InteractionsService();

    async createInteraction(req: Request, res: Response) {

        const { 
            step_id, 
            user_id,
            action,
            course_id,
            course_exam_id
        } = req.body;

        try {
            const newInteraction = await this.interactionsService.createInteraction({
                step_id,
                user_id,
                action,
                course_id,
                course_exam_id
            });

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

    async findInteractions(req: Request, res: Response) {
        try {
            const { user_id, action, course_id, course_exam_id } = req.query;

            const interactions = await this.interactionsService.findInteractions({
                user_id: user_id as string,
                action: action as ActionType,
                course_id: course_id ? String(course_id) : undefined,
                course_exam_id: course_exam_id ? String(course_exam_id) : undefined
            });

            return res.status(200).json(interactions);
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
