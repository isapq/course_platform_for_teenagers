import prisma from "../lib/prisma.js";
import { CreateInteraction, FindInteractions } from "../dtos/interaction.dto.js";

export class InteractionsRepository {
    async newInteraction(data: CreateInteraction) {
        return prisma.interaction.create({
            data: {
                step_id: data.step_id || null,
                user_id: data.user_id,
                action: data.action,
                course_id: data.course_id || null,
                course_exam_id: data.course_exam_id || null,
            }
        })
    }

    async findInteractions(filters: FindInteractions) {
        return prisma.interaction.findMany({
            where: {
                user_id: filters.user_id,
                action: filters.action,
                course_id: filters.course_id,
                course_exam_id: filters.course_exam_id,
            },
            orderBy: {
                created_at: "desc"
            }
        })
    }
}
