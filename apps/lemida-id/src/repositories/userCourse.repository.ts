import { Prisma } from "@prisma/client";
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

    async createUserCourse(data: createUserCourse, db: Prisma.TransactionClient = prisma) {
        return db.userCourse.create({
            data: {
                user_id: data.user_id,
                course_id: data.course_id
            }
        })
    }
}