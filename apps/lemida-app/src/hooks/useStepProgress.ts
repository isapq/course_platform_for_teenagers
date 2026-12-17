import {
    findStepProgress as findStepProgressService,
    createStepProgress as createStepProgressService
} from "@/services/stepProgress";
import { useCallback, useEffect, useState } from "react";

export function useStepProgress(step_id: string, user_id: string) {
    const [stepProgressError, setStepProgressError] = useState<string | null>(null);
    const [stepProgressLoading, setStepProgressLoading] = useState(false);
    const [stepProgressData, setStepProgressData] = useState<any>(null);

    const loadStepProgress = useCallback(async () => {
        if (!step_id || !user_id) {
            setStepProgressError("ID da etapa ou do usuário vazio.");
            setStepProgressData(null);
            return;
        }

        setStepProgressLoading(true);
        setStepProgressError(null);

        try {
            const stepProgress = await findStepProgressService(
                step_id,
                user_id
            );

            if (!stepProgress || stepProgress.length === 0) {
                setStepProgressError("Progresso da etapa não encontrado.");
                setStepProgressData(null);
                return;
            }

            setStepProgressData(stepProgress);
        } catch (err) {
            setStepProgressError(
                err instanceof Error
                    ? err.message
                    : "Erro desconhecido ao buscar o progresso da etapa."
            );
        } finally {
            setStepProgressLoading(false);
        }
    }, [step_id, user_id]);

    useEffect(() => {
        loadStepProgress();
    }, [loadStepProgress]);

    async function newStepProgress() {
        if (!step_id || !user_id) {
            throw new Error("ID da etapa ou do usuário vazio.");
        }

        setStepProgressLoading(true);
        setStepProgressError(null);

        try {
            const result = await createStepProgressService(step_id, user_id);

            setStepProgressData(result);

            return result;
        } catch (err) {
            const message =
            err instanceof Error
                ? err.message
                : "Erro desconhecido ao criar progresso.";

            setStepProgressError(message);

            throw err;
        } finally {
            setStepProgressLoading(false);
        }
    }

    return {
        stepProgressData,
        stepProgressLoading,
        stepProgressError,
        loadStepProgress,
        newStepProgress,
    };
}