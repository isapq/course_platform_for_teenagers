"use client"

import { saveExamAnswer } from "@/services/examAnswer";
import { useState } from "react";

export function useSaveExamAnswer() {
    const [isSaving, setIsSaving] = useState(false);

    const handleSaveExamAnswer = async (
        user_id: string,
        exam_question_id: string,
        answer: string
    ) => {
        setIsSaving(true);

        try {
            const response = await saveExamAnswer(user_id, exam_question_id, answer);

            return response;
        } finally {
            setIsSaving(false);
        }
    };

    return {
        saveExamAnswer: handleSaveExamAnswer,
        isSaving,
    };
}
