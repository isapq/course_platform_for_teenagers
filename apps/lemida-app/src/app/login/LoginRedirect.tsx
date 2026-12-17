"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/hooks/useAuth";
import { Loading } from "../components/Loading";
import { Box } from "@mui/material";

export default function LoginRedirect({
    children,
}: {
    children: React.ReactNode;
}) {
    const {
        isAuthenticated,
        isLoading,
    } = useAuth();

    const router = useRouter();

    useEffect(() => {
        if (isLoading) {
            return;
        }

        if (isAuthenticated) {
            router.replace("/");
        }
    }, [
        isLoading,
        isAuthenticated,
        router,
    ]);

    if (isLoading) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Loading/>
            </Box>
        );
    }

    if (isAuthenticated) {
        return null;
    }

    return <>{children}</>;
}
