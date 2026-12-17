import { api } from "./api";

export async function getStepContent(step_id: string) {
    const response = await api.get("/stepContent/findStepContent", {
        params: { step_id }
    });

    if (!response) {
        throw new Error("Erro ao tentar pegar o conteúdo do step.")
    };

    return response.data;
}