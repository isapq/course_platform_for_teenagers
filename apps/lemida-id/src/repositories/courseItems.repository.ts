import prisma from "../lib/prisma.js";

export class CourseItemsRepository {
    async findByCourseId(id: string) {
        return prisma.courseItems.findMany({
            where: {
                course_id: id,
            }
        })
    }
}