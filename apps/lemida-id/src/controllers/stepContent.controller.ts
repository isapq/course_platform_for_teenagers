import { StepContentService } from "../services/stepContent.service.js";

export class StepContentController {

    private stepContentService = new StepContentService();

    async findStepContent(req: Request, res: Response) {

        const { step_id } = req.query;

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