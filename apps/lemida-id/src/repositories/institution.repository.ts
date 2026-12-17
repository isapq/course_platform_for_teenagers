import prisma from "../lib/prisma.js";
import { CreateInstitution } from "../dtos/create-institution.dto.js";

export class InstitutionRepository {
    async findInstitutionById(id: string) {
        return prisma.institution.findUnique({
            where: {
                id,
            }
        })
    }
}