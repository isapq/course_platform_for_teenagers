"use client"

import { findUserConsent, TERMS_CONSENT_TYPE, UserConsent } from "@/services/userConsent";
import { useEffect, useState } from "react";

export function useUserConsent(user_id?: string, type: string = TERMS_CONSENT_TYPE) {
    const [userConsent, setUserConsent] = useState<UserConsent | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function getUserConsent() {
            if (!user_id) {
                setUserConsent(null);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setError(null);

            try {
                const response = await findUserConsent(user_id, type);
                setUserConsent(response.userConsent);
            } catch (err) {
                setUserConsent(null);
                setError(
                    err instanceof Error
                        ? err.message
                        : "Erro ao buscar o consentimento do usuário."
                );
            } finally {
                setIsLoading(false);
            }
        }

        getUserConsent();
    }, [user_id, type]);

    return {
        userConsent,
        isLoading,
        error
    };
}
