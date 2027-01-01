import { api } from "./api";

export type ExamQuestion = {
    id: string;
    course_exam_id: string;
    question_title: string;
    description: string | null;
    options: string[];
    tab: number;
    created_at: string;
    updated_at: string;
};

export async function findExamQuestions(course_exam_id: string) {
    const response = await api.get<{ examQuestions: ExamQuestion[] }>(
        "/examQuestions/findByCourseExamId",
        {
            params: {
                course_exam_id,
            }
        }
    );

    return response.data;
}
