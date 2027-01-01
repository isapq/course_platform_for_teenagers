import prisma from "../lib/prisma.js";

export class CourseExamRepository {
    async findById(id: string) {
        return prisma.courseExam.findUnique({
            where: {
                id,
            }
        })
    }

    async findByCourseId(course_id: string) {
        return prisma.courseExam.findMany({
            where: {
                course_id,
            },
            orderBy: {
                created_at: "asc"
            }
        })
    }
}
