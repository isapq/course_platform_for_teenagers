"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Loading } from "../components/Loading";
import { Box, Button } from "@mui/material";
import LogoutIcon from '@mui/icons-material/Logout';
import Sidebar from "../components/Sidebar";

export default function PrivateLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const {
        isAuthenticated,
        isLoading,
    } = useAuth();
    const router = useRouter();
    const { logout } = useAuth();

    useEffect(() => {
        if (isLoading) {
            return;
        }

        if (!isAuthenticated) {
            router.replace("/login");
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

    if (!isAuthenticated) {
        return null;
    }

    const handleLogout = async () => {
        logout();
        router.replace("/login");
    };

    return (
        <Box sx={{
            display: "flex", 
            minHeight: "100vh",
        }}>
        <Sidebar />

        <Button
            sx={{
                width: "60px", 
                height: "60px",
                position: "absolute",
                top: "28px",
                right: "30px"
            }}
            onClick={() => handleLogout()}
        >
          <LogoutIcon/>
        </Button>

        <Box
            component="main"
            sx={{
            flex: 1,
            minWidth: 0,
            p: 3,
            marginLeft: {
                xs: "0",
                md: "5%"
            }
            }}
        >
            {children}
        </Box>
        </Box>
    );
}