import { Prisma } from "@prisma/client";
import prisma from "../lib/prisma.js";
import { CreateUserConsent } from "../dtos/create-userConsent.dto.js";

export class UserConsentRepository {
    async createUserConsent(data: CreateUserConsent, db: Prisma.TransactionClient = prisma) {
        return db.userConsent.create({
            data: {
                user_id: data.user_id,
                type: data.type,
            }
        })
    }

    async findByUserIdAndType(user_id: string, type: string) {
        return prisma.userConsent.findFirst({
            where: {
                user_id,
                type,
            }
        })
    }
}
