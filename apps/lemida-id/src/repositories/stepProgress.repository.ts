import prisma from "../lib/prisma.js";
import { CreateStepProgress } from "../dtos/create-StepProgress.dto.js";

export class StepProgressRepository {
    async newStepProgress(StepProgressData: CreateStepProgress) {
        return prisma.stepProgress.create({
            data: {
                step_id: StepProgressData.step_id,
                user_id: StepProgressData.user_id,
            }
        })
    }

    async existStepProgress(StepProgressData: CreateStepProgress) {
        return prisma.stepProgress.findFirst({
            where: {
                step_id: StepProgressData.step_id,
                user_id: StepProgressData.user_id,
            }
        })
    }
}