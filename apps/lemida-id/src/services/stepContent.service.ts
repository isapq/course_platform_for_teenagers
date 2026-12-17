import { StepContentRepository } from "../repositories/stepContent.repository.js";
import { StepsRepository } from "../repositories/steps.repository.js";

export class StepContentService {
    private stepContentRepository = new StepContentRepository();
    private stepsRepository = new StepsRepository();

    async findStepContent(step_id: string) {
        const step = await this.stepsRepository.findByStepId(step_id);
        const stepContent = await this.stepContentRepository.findByStepId(step_id);

        if (!step) {
            throw new Error("Não step com esse ID.");
        }

        if (stepContent.length === 0) {
            throw new Error("Não existem conteúdo vínculado a esse step.");
        }

        const organizerContent = stepContent.reduce((acc, item) => {
            if (!acc[item.index_tab]) {
                acc[item.index_tab] = [];
            }

            acc[item.index_tab].push(item);

            return acc;
        }, {} as Record<number, typeof stepContent>);

        return {
            organizerContent
        };
    }
}
