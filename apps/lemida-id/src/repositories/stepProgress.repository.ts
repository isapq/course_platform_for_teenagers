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

    async lastStepProgress(user_id: string) {
        return prisma.stepProgress.findFirst({
            where: {
                user_id,
            },
            orderBy: {
                created_at: 'desc'
            }
        })
    }

    async stepsProgress(user_id: string) {
        return prisma.stepProgress.findMany({
            where: {
                user_id,
            },
            orderBy: {
                created_at: 'desc'
            }
        })
    }
}