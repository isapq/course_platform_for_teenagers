import { api } from "./api";
import { action } from "@/types/action";

export type Interaction = {
    id: string;
    step_id: string | null;
    user_id: string;
    action: action;
    course_id: string | null;
    course_exam_id: string | null;
    created_at: string;
    updated_at: string;
};

export type InteractionCourseData = {
    course_id?: string;
    course_exam_id?: string;
};

export async function createInteraction (
    step_id: string | null, 
    user_id: string,
    action: action,
    courseData: InteractionCourseData = {}
) {
    const response = await api.post("/interactions/createInteraction", {
        step_id,
        user_id,
        action,
        ...courseData
    });

    if (!response) {
        throw new Error("Erro ao tentar incluir os dados em interactions.")
    };

    return response.data;
}

export async function findInteractions(
    user_id: string,
    action: action,
    courseData: InteractionCourseData = {}
) {
    const response = await api.get<{ interactions: Interaction[] }>(
        "/interactions/findInteractions",
        {
            params: {
                user_id,
                action,
                ...courseData
            }
        }
    );

    return response.data;
}
