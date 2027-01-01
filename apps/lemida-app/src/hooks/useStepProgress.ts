import {
    findLastStepProgress as findLastStepProgressService,
    createStepProgress as createStepProgressService,
    stepsProgress as stepsProgressService
} from "@/services/stepProgress";
import { useCallback, useEffect, useState } from "react";

export function useStepProgress(step_id?: string | undefined, user_id?: string) {
    const [stepProgressError, setStepProgressError] = useState<string | null>(null);
    const [stepProgressLoading, setStepProgressLoading] = useState(false);
    const [stepProgressData, setStepProgressData] = useState<any>(null);
    const [allStepsProgress, setAllStepsProgress] = useState<any[]>([]);
    const [countSteps, setCountSteps] = useState<number>(0);

    const lastStepProgress = useCallback(async () => {
        if (!user_id) {
            setStepProgressError("ID do usuário vazio.");
            setStepProgressData(null);
            return;
        }

        setStepProgressLoading(true);
        setStepProgressError(null);

        try {
            const response = await findLastStepProgressService(
                user_id
            );

            if (!response?.stepProgress) {
                setStepProgressData(null);
                return;
            }

            setStepProgressData(response);
        } catch (err) {
            setStepProgressError(
                err instanceof Error
                    ? err.message
                    : "Erro desconhecido ao buscar o progresso da etapa."
            );
        } finally {
            setStepProgressLoading(false);
        }
    }, [user_id]);

    useEffect(() => {
        lastStepProgress();
    }, [lastStepProgress]);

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

    const stepsProgress = useCallback(async () => {
        if (!user_id) {
            setStepProgressError("ID do usuário vazio.");
            setStepProgressData(null);
            return;
        }

        setStepProgressLoading(true);
        setStepProgressError(null);

        try {
            const response = await stepsProgressService(
                user_id
            );

            const steps = response?.stepProgress ?? [];

            setCountSteps(steps.length);
            setAllStepsProgress(steps);
        } catch (err) {
            setStepProgressError(
                err instanceof Error
                    ? err.message
                    : "Erro desconhecido ao buscar o progresso da etapa."
            );
            setAllStepsProgress([]);
        } finally {
            setStepProgressLoading(false);
        }
    }, [user_id]);

    useEffect(() => {
        stepsProgress();
    }, [stepsProgress]);

    return {
        stepProgressData,
        stepProgressLoading,
        stepProgressError,
        lastStepProgress,
        newStepProgress,
        stepsProgress,
        allStepsProgress,
        countSteps
    };
}