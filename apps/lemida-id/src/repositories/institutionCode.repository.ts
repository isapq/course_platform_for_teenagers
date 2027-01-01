import prisma from "../lib/prisma.js";

export class InstitutionCodeRepository {
    async findActiveByCode(code: string) {
        return prisma.institutionCode.findFirst({
            where: {
                code,
                is_active: true,
            },
            include: {
                institution: {
                    select: {
                        id: true,
                        name: true,
                    }
                }
            }
        })
    }
}
