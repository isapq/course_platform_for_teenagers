
import { useDataCourse } from "@/hooks/useDataCourse";
import { useStepProgress } from "@/hooks/useStepProgress";
import { useUserRole } from "@/hooks/useUserRole";
import { getAuth } from "@/lib/auth-storage";
import { Box, Tooltip } from "@mui/material";
import { useEffect, useState } from "react";

export function CardsConquist() {
    const [isFinishCourse, setIsFinishCourse] = useState(false);
    const userData = getAuth()?.user;

    const { userRoleData } = useUserRole(userData?.id);
    const courseId = userRoleData?.course_id;

    const { countStepsDataCourse } = useDataCourse(courseId);
    const { countSteps } = useStepProgress(undefined, userData?.id);

    const porcentProgress = countStepsDataCourse > 0
        ? (countSteps / countStepsDataCourse) * 100
        : 0;

    useEffect(() => {
        setIsFinishCourse(
            countStepsDataCourse > 0 &&
            porcentProgress >= 100
        );
    }, [porcentProgress, countStepsDataCourse]);

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "row",
                gap: { xs: "3px", md: "15px" },
            }}
        >
            {!isFinishCourse && (
                <Tooltip
                    title="Conquistas ainda não foram desbloqueadas."
                    arrow
                >
                    <Box
                        sx={{
                            backgroundColor: "#74747477",
                            width: "250px",
                            height: "400px",
                            borderRadius: "10px",
                            cursor: "help",
                            flexShrink: 0,
                        }}
                    />
                </Tooltip>
            )}

            {isFinishCourse && (
                <Box
                    sx={{
                        width: "300px",
                        height: "400px",
                        borderRadius: "10px",
                        overflow: "hidden",
                        flexShrink: 0,
                    }}
                >
                    <iframe
                        src="/conquists/mestre-do-conhecimento.html"
                        title="Conquista Mestre do Conhecimento"
                        style={{
                            width: "100%",
                            height: "100%",
                            border: "none",
                            display: "block",
                        }}
                    />
                </Box>
            )}
        </Box>
    );
}
