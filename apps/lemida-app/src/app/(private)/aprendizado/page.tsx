"use client";

import { Typography, Box, Button, Divider, useMediaQuery } from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { useEffect, useState } from "react";
import Image from "next/image";

import { getAuth } from "@/lib/auth-storage";
import { useUserRole } from "@/hooks/useUserRole";
import { useDataCourse } from "@/hooks/useDataCourse";
import { useStepProgress } from "@/hooks/useStepProgress";
import LearningPhaseCard from "@/app/components/learningPhaseCard/LearningPhaseCard";
import { Loading } from "@/app/components/Loading";
import { ButtonContinueOrStart } from "@/app/components/ButtonContinueOrStart";
import { ExamCard } from "@/app/components/examCard/ExamCard";

import theme from "@/theme";
import { topBox, mainBox, dividerWhite } from "./styles";
import { useCourseExams } from "@/hooks/useCourseExams";
import { useInteractions } from "@/hooks/useInteractions";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function aprendizado() {
    const userData = getAuth()?.user;
    const [openActivityId, setOpenActivityId] = useState<number | null>(null);
    const [isFinishCourse, setIsFinishCourse] = useState<boolean>(false);
    
    const {
        userRoleData,
        isLoading,
        error,
    } = useUserRole(userData?.id);

    const courseId = userRoleData?.course_id;

    const {
        countSteps
    } = useStepProgress(undefined, userData?.id)

    const {
        dataCourse,
        dataCourseError,
        dataCourseIsloading,
        countStepsDataCourse
    } = useDataCourse(courseId);

    const {
        stepProgressData,
        stepProgressLoading,
        stepProgressError,
    } = useStepProgress(undefined, userData?.id);

    const {
        courseExams,
        isLoading: courseExamsLoading,
        error: courseExamsError
    } = useCourseExams(courseId);

    const {
        interactions: finishedExams,
        interactionsLoading: finishedExamsLoading
    } = useInteractions({
        user_id: userData?.id,
        action: "finish_exam",
        course_id: courseId
    });

    const isMd = useMediaQuery(theme.breakpoints.up("md"));

    const porcentProgress = countStepsDataCourse > 0
        ? (countSteps / countStepsDataCourse) * 100
        : 0;

    useEffect(() => {
        if (porcentProgress === 100) setIsFinishCourse(true);
    }, [porcentProgress])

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
                        gap: !isMd ? "10px" : "30px"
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

                    {!isFinishCourse && (
                        <ButtonContinueOrStart 
                            dataCourse={dataCourse} 
                            stepProgressData={stepProgressData}
                        />
                    )}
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
                                userId={userData?.id}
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

                {!courseExamsLoading && !finishedExamsLoading && courseExams.map((exam) => (
                    <ExamCard
                        key={exam.id}
                        courseExamsId={exam.id}
                        courseExamsTitle={exam.title}
                        isFinished={finishedExams.some(
                            (finishedExam) => finishedExam.course_exam_id === exam.id
                        )}
                    />
                ))}
            </Box>
        </div>
    )
}