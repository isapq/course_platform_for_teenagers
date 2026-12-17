import prisma from "../lib/prisma.js";
import { ActionType } from "@prisma/client";

export class InteractionsRepository {
    async newInteraction(step_id: string, user_id: string, action: ActionType) {
        return prisma.interaction.create({
            data: {
                step_id,
                user_id,
                action
            }
        })
    }
}