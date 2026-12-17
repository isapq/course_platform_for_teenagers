import prisma from "../lib/prisma.js";

export class StepContentRepository {
    async findByStepId(step_id: string) {
        return prisma.stepContent.findMany({
            where: {
                step_id
            }
        })
    }
}