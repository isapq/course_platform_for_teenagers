"use client";

import { Typography, Box, Button, Divider, useMediaQuery } from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { useState } from "react";

import { getAuth } from "@/lib/auth-storage";
import { useUserRole } from "@/hooks/useUserRole";
import { useDataCourse } from "@/hooks/useDataCourse";
import LearningPhaseCard from "@/app/components/learningPhaseCard/LearningPhaseCard";
import { Loading } from "@/app/components/Loading";

import theme from "@/theme";
import { topBox, mainBox, dividerWhite } from "./styles";


export default function aprendizado() {
    const userData = getAuth()?.user;
    const [openActivityId, setOpenActivityId] = useState<number | null>(null);
    
    const {
        userRoleData,
        isLoading,
        error,
    } = useUserRole(userData?.id);

    const courseId = userRoleData?.course_id;

    const {
        dataCourse,
        dataCourseError,
        dataCourseIsloading
    } = useDataCourse(courseId);

    const isMd = useMediaQuery(theme.breakpoints.up("md"));

    return (
        <div>
            <Box
                component="main"
                sx={mainBox}
            >
                <Typography
                    sx={{
                        fontSize: "30px",
                        marginRight: "auto"
                    }}
                >
                    Aprendizado
                </Typography>

                <Box
                    sx={{
                        ...topBox,
                        flexDirection: isMd ? "row" : "column",
                    }}
                >
                    {isMd && (
                        <Typography>
                            Olá {userData?.first_name}! Esse é seu espaço para
                            aprender e por seu curto em prática!
                        </Typography>
                    )}

                    {isMd && (
                        <Divider
                            sx={dividerWhite}
                        />
                    )}

                    <AccountBalanceIcon/>

                    <Typography>
                        {userRoleData?.course_name ?? "Curso não encontrado"}
                    </Typography>

                    <Button>
                        AJUSTAR
                    </Button>
                </Box>


                {dataCourseIsloading ? (
                    <Loading/>
                ) : dataCourseError ? (
                    <Typography>Erro ao carregar as atividades.</Typography>
                ) : (
                    (dataCourse ?? [])
                        .sort((a, b) => a.phase.localeCompare(b.phase, "pt-BR"))
                        .map((activity) => (
                            <LearningPhaseCard
                                key={activity.id}
                                activity={activity}
                                activityOpen={openActivityId === activity.id}
                                onToggle={() =>
                                    setOpenActivityId(
                                        openActivityId === activity.id
                                            ? null
                                            : activity.id
                                    )
                                }
                            />
                        ))
                )}

            </Box>
        </div>
    )
}