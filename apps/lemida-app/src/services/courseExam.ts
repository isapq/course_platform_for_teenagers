import { api } from "./api";

export type CourseExam = {
    id: string;
    title: string;
    course_id: string;
    created_at: string;
    updated_at: string;
};

export async function findCourseExams(course_id: string) {
    const response = await api.get<{ courseExams: CourseExam[] }>(
        "/courseExams/findByCourseId",
        {
            params: {
                course_id,
            }
        }
    );

    return response.data;
}
