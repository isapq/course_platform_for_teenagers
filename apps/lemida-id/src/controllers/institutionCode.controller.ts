import { InstitutionCodeService } from "../services/institutionCode.service.js";
import { Request, Response } from "express";

export class InstitutionCodeController {
    private institutionCodeService = new InstitutionCodeService();

    async validateCode(req: Request, res: Response) {
        try {
            const { code } = req.query;

            const institution = await this.institutionCodeService.validateCode(code as string);

            return res.status(200).json(institution);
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
