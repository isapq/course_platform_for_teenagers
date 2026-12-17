import { getStepContent } from "@/services/getStetContent";
import { useEffect, useState } from "react";

export function useGetContent(step_id: string) {
    const [ stepContentError, setStepContentError ] = useState<any>();
    const [ stepContentLoading, setStepContentLoading ] = useState<boolean>(false);
    const [ stepContentData, setStepContentData ] = useState<any>();

    useEffect(() => {
        setStepContentLoading(true);

        async function getContent() {
            if (!step_id) {
                setStepContentError("ID do step vazio.")
                setStepContentLoading(false);
                return;
            }

            try {
                const stepContent = await getStepContent(step_id);

                if (!stepContent || stepContent.length === 0) {
                    setStepContentError("Conteúdo do step veio vazio.");
                    return "Conteúdo do step veio vazio."        
                }

                setStepContentData(stepContent);
            } catch (err) {
                setStepContentError(
                    err instanceof Error
                        ? err.message
                        : "Erro desconhecido ao buscar dados do curso."
                );
            } finally {
                setStepContentLoading(false);
            }
        }

        getContent();
    }, [ step_id ])

    return {
        stepContentData,
        stepContentLoading,
        stepContentError
    }
}