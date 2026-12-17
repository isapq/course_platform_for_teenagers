import { api } from "./api";

export async function findDataCourse (course_id: string) {
    const response = await api.get("/dataCourse/findDataCourse", {
        params: { course_id }
    });

    if (!response) {
        throw new Error("Erro ao tentar pegar as informações do curso.")
    };

    return response.data;
}
