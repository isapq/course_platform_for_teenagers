import { api } from "./api";

export type ExamAnswer = {
    id: string;
    user_id: string;
    exam_question_id: string;
    answer: string;
    created_at: string;
    updated_at: string;
};

export async function saveExamAnswer(
    user_id: string,
    exam_question_id: string,
    answer: string
) {
    const response = await api.post<{ examAnswer: ExamAnswer }>(
        "/examAnswers/saveExamAnswer",
        {
            user_id,
            exam_question_id,
            answer,
        }
    );

    return response.data;
}

export type ExamScore = {
    correctAnswers: number;
    totalQuestions: number;
    percentage: number;
};

export async function findExamScore(user_id: string, course_exam_id: string) {
    const response = await api.get<ExamScore>("/examAnswers/findExamScore", {
        params: {
            user_id,
            course_exam_id,
        }
    });

    return response.data;
}
