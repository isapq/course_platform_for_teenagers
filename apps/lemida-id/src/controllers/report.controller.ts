import type { Request, Response, NextFunction } from "express";
import { ReportsService } from "../services/reports.service.js";

export class ReportsController {
    private reportsService = new ReportsService();

    async generateCertificate(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            const user_id = req.params.user_id as string;

            const pdf = await this.reportsService.generateCertificate(user_id);

            res
                .status(200)
                .type("application/pdf")
                .attachment("certificado.pdf")
                .send(pdf);
        } catch (error) {
            next(error);
        }
    }
}