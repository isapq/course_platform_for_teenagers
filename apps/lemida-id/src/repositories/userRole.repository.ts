import { Prisma } from "@prisma/client";
import prisma from "../lib/prisma.js";
import { CreateUserRole } from "../dtos/create-userRole.dto.js";

export class UserRoleRepository {
    async findRoleByUserId(userId: string) {
        return prisma.userRole.findFirst({
            where: {
                user_id: userId
            }
        })
    }

    async createRole(data: CreateUserRole, db: Prisma.TransactionClient = prisma) {
        return db.userRole.create({
            data: {
                user_id: data.user_id,
                institution_id: data.institution_id
            }
        })
    }
}