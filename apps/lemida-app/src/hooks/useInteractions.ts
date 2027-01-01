import {
    createInteraction,
    findInteractions,
    Interaction,
    InteractionCourseData
} from "@/services/interactions";
import { useEffect, useState } from "react";
import { action } from "@/types/action";

type InteractionSearch = InteractionCourseData & {
    user_id?: string;
    action: action;
};

export function useInteractions(search?: InteractionSearch) {
    const [interactions, setInteractions] = useState<Interaction[]>([]);
    const [interactionsLoading, setInteractionsLoading] = useState(Boolean(search));
    const [interactionsError, setInteractionsError] = useState<string | null>(null);

    const user_id = search?.user_id;
    const searchAction = search?.action;
    const course_id = search?.course_id;
    const course_exam_id = search?.course_exam_id;

    useEffect(() => {
        async function getInteractions() {
            if (!user_id || !searchAction || (!course_id && !course_exam_id)) {
                setInteractions([]);
                setInteractionsLoading(false);
                return;
            }

            setInteractionsLoading(true);
            setInteractionsError(null);

            try {
                const response = await findInteractions(user_id, searchAction, {
                    course_id,
                    course_exam_id
                });
                setInteractions(response.interactions);
            } catch (err) {
                setInteractions([]);
                setInteractionsError(
                    err instanceof Error
                        ? err.message
                        : "Erro ao buscar as interações."
                );
            } finally {
                setInteractionsLoading(false);
            }
        }

        getInteractions();
    }, [user_id, searchAction, course_id, course_exam_id]);

    const handleNewInteraction = async (
        step_id: string | null, 
        user_id: string,
        action: action,
        courseData?: InteractionCourseData
    ) => {
        const response = createInteraction(step_id, user_id, action, courseData);

        return response;
    }

    return {
        newInteraction: handleNewInteraction,
        interactions,
        hasInteraction: interactions.length > 0,
        interactionsLoading,
        interactionsError,
    };
}
