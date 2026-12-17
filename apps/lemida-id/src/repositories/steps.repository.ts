import prisma from "../lib/prisma.js";

export class StepsRepository {
    async findByCourseId(id: string) {
        return prisma.steps.findMany({
            where: {
                course_id: id,
            }
        })
    }

    async findByStepId(id: string) {
        return prisma.steps.findFirst({
            where: {
                id
            }
        })
    }
}