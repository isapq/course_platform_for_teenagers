import { ActionType } from "@prisma/client";
import { StepProgressRepository } from "../repositories/stepProgress.repository.js";
import { CreateStepProgress } from "../dtos/create-StepProgress.dto.js";

export class StepProgressService {
    private stepProgressRepository = new StepProgressRepository();

    async createStepProgress(stepProgressData: CreateStepProgress) {
        const {
            step_id,
            user_id
        } = stepProgressData;

        if (!step_id || !user_id) {
            throw new Error("Erro ao tentar criar registro em step_progress. step_id ou user_id inválidos.")
        }

        const existing = await this.stepProgressRepository.existStepProgress(stepProgressData);
        
        if (existing) {
            throw new Error("Esta etapa já foi concluída anteriormente.")
        }

        const stepProgress = await this.stepProgressRepository.newStepProgress(stepProgressData);

        return {
            stepProgress
        }
    }

    async findLastStepProgress(user_id: string) {
        if (!user_id) {
            throw new Error("Erro ao consultar registro em step_progress. user_id inválido.")
        }

        const stepProgress = await this.stepProgressRepository.lastStepProgress(user_id);

        return {
            stepProgress,
        }
    }

    async getStepsProgress(user_id: string) {
        if (!user_id) {
            throw new Error("Erro ao consultar registro em step_progress. user_id inválido.")
        }

        const stepProgress = await this.stepProgressRepository.stepsProgress(user_id);

        return {
            stepProgress
        }
    }
}
