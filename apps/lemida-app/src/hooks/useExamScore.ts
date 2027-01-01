"use client"

import { ExamScore, findExamScore } from "@/services/examAnswer";
import { useEffect, useState } from "react";

export function useExamScore(user_id?: string, course_exam_id?: string) {
    const [examScore, setExamScore] = useState<ExamScore | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function getExamScore() {
            if (!user_id || !course_exam_id) {
                setExamScore(null);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setError(null);

            try {
                const response = await findExamScore(user_id, course_exam_id);
                setExamScore(response);
            } catch (err) {
                setExamScore(null);
                setError(
                    err instanceof Error
                        ? err.message
                        : "Erro ao buscar a nota da prova."
                );
            } finally {
                setIsLoading(false);
            }
        }

        getExamScore();
    }, [user_id, course_exam_id]);

    return {
        examScore,
        isLoading,
        error
    };
}
