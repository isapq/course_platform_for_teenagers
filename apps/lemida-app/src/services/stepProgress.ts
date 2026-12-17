import { api } from "./api";

export async function createStepProgress (
    step_id: string, 
    user_id: string,
) {
    const response = await api.post("/stepProgress/createStepProgress", {
        step_id,
        user_id,
    });

    if (!response) {
        throw new Error("Erro ao tentar incluir os dados em step progress.")
    };

    return response.data;
}

export async function findStepProgress (
    step_id: string, 
    user_id: string,
) {
    const response = await api.get("/stepProgress/findStepProgress", {
        params: {
            step_id,
            user_id,
        }
    });

    if (!response) {
        throw new Error("Erro ao tentar o progresso em step progress.")
    };

    return response.data;
}
