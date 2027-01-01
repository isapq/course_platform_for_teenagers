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

export async function findLastStepProgress (
    user_id: string,
) {
    const response = await api.get("/stepProgress/findLastStepProgress", {
        params: {
            user_id,
        }
    });

    if (!response) {
        throw new Error("Erro ao tentar o progresso em step progress.")
    };

    return response.data;
}

export async function stepsProgress (
    user_id: string,
) {
    const response = await api.get("/stepProgress/getStepsProgress", {
        params: {
            user_id,
        }
    });

    if (!response) {
        throw new Error("Erro ao tentar o progresso em step progress.")
    };

    return response.data;
}
