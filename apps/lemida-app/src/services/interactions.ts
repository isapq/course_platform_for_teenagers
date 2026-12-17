import { api } from "./api";
import { action } from "@/types/action";

export async function createInteraction (
    step_id: string, 
    user_id: string,
    action: action
) {
    const response = await api.post("/interactions/createInteraction", {
        step_id,
        user_id,
        action
    });

    if (!response) {
        throw new Error("Erro ao tentar incluir os dados em interactions.")
    };

    return response.data;
}
