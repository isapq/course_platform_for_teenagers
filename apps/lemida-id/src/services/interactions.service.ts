import { ActionType } from "@prisma/client";
import { InteractionsRepository } from "../repositories/interactions.repository.js";

export class InteractionsService {
    private interactionsRepository = new InteractionsRepository();

    async createInteraction(step_id: string, user_id: string, action: ActionType) {
        if (!step_id || !user_id || !action) {
            throw new Error("Não foi possível criar a interação por falta de dados.");
        }

        if (!["finish_step", "logged_in", "logged_out", "finish_level"].includes(action)) {
            throw new Error("Ação inválida.");
        }

        const interaction = await this.interactionsRepository.newInteraction(
            step_id,
            user_id,
            action
        );

        return {
            interaction
        };
    }
}
