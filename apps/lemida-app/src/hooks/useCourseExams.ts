"use client"

import { CourseExam, findCourseExams } from "@/services/courseExam";
import { useEffect, useState } from "react";

export function useCourseExams(course_id?: string) {
    const [courseExams, setCourseExams] = useState<CourseExam[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function getCourseExams() {
            if (!course_id) {
                setCourseExams([]);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setError(null);

            try {
                const response = await findCourseExams(course_id);
                setCourseExams(response.courseExams);
            } catch (err) {
                setCourseExams([]);
                setError(
                    err instanceof Error
                        ? err.message
                        : "Erro ao buscar as provas do curso."
                );
            } finally {
                setIsLoading(false);
            }
        }

        getCourseExams();
    }, [course_id]);

    return {
        courseExams,
        isLoading,
        error
    };
}
