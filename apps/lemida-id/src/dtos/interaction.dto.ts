import { ActionType } from "@prisma/client";

export type CreateInteraction = {
    step_id?: string | null;
    user_id: string;
    action: ActionType;
    course_id?: string | null;
    course_exam_id?: string | null;
};

export type FindInteractions = {
    user_id: string;
    action: ActionType;
    course_id?: string;
    course_exam_id?: string;
};
