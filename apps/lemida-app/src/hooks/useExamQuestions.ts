"use client"

import { ExamQuestion, findExamQuestions } from "@/services/examQuestion";
import { useEffect, useState } from "react";

export function useExamQuestions(course_exam_id?: string | null) {
    const [examQuestions, setExamQuestions] = useState<ExamQuestion[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function getExamQuestions() {
            if (!course_exam_id) {
                setExamQuestions([]);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setError(null);

            try {
                const response = await findExamQuestions(course_exam_id);
                setExamQuestions(response.examQuestions);
            } catch (err) {
                setExamQuestions([]);
                setError(
                    err instanceof Error
                        ? err.message
                        : "Erro ao buscar as perguntas da prova."
                );
            } finally {
                setIsLoading(false);
            }
        }

        getExamQuestions();
    }, [course_exam_id]);

    return {
        examQuestions,
        isLoading,
        error
    };
}
