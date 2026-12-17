"use client"

import { userRole } from "@/services/userRole";
import { useEffect, useState } from "react";

export function useUserRole (user_id: string) {
    const [userRoleData, setUserRoleData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>(false);

    useEffect(() => {
        if (!user_id) {
            setUserRoleData(null);
            return;
        }

        async function getUserRoleData() {
            try {
                setIsLoading(true);
                const response = await userRole(user_id);
                setUserRoleData(response);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err
                        : new Error("Erro ao buscar role do usuário.")
                )
            } finally {
                setIsLoading(false);
            }
        }

        getUserRoleData();
    }, [user_id]);

    return {
        userRoleData,
        isLoading,
        error
    }
}