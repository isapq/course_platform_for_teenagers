import prisma from "../lib/prisma.js";
import { createUserCourse } from "../dtos/create-userCourse.dto.js";

export class UserCourseRepository {
    async findUserCourseByUserId(userId: string) {
        return prisma.userCourse.findFirst({
            where: {
                user_id: userId
            }
        })
    }

    async createUserCourse(data: createUserCourse) {
        return prisma.userCourse.create({
            data: {
                user_id: data.user_id,
                course_id: data.course_id
            }
        })
    }
}