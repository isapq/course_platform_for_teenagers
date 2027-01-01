import { UserConsentService } from "../services/userConsent.service.js";
import { Request, Response } from "express";

export class UserConsentController {
    private userConsentService = new UserConsentService();

    async createUserConsent(req: Request, res: Response) {
        try {
            const newUserConsent = await this.userConsentService.createUserConsent(req.body);

            return res.status(201).json(newUserConsent);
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

    async findUserConsent(req: Request, res: Response) {
        try {
            const { user_id, type } = req.query;

            const userConsent = await this.userConsentService.findUserConsent(
                user_id as string,
                type as string
            );

            return res.status(200).json(userConsent);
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
