import prisma from "../lib/prisma.js";

export class CourseRepository {
    async findCourseById(id: string) {
        return prisma.course.findFirst({
            where: {
                id,
            }
        })
    }
}