import { useDataCourse } from "@/hooks/useDataCourse";
import { useStepProgress } from "@/hooks/useStepProgress";
import { useUserRole } from "@/hooks/useUserRole";
import { getAuth } from "@/lib/auth-storage";
import { Box, Typography } from "@mui/material";
import Image from "next/image"


export const ProgressBox = () => {
    const userData = getAuth()?.user;

    const {
        userRoleData,
    } = useUserRole(userData?.id);

    const courseId = userRoleData?.course_id;

    const {
        countSteps
    } = useStepProgress(undefined, userData?.id)

    const {
        countStepsDataCourse
    } = useDataCourse(courseId);

    const porcentProgress = countStepsDataCourse > 0
        ? (countSteps / countStepsDataCourse) * 100
        : 0;

    const totalOctopuses = Math.min(10, Math.max(0, Math.floor(porcentProgress / 10)));

    return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <Typography variant="h1">
            {Math.round(porcentProgress)}% concluido
          </Typography>

          <Box
            sx={{
              bgcolor: "secondary.main",
              boxShadow: "0 4px 18px rgba(91, 63, 214, 0.14)",
              display: "flex",
              flexDirection: "row",
              flexWrap: {
                xs: "wrap",
                sm: "nowrap"
              },
              justifyContent: {
                xs: "center",
                sm: "flex-start"
              },
              height: "auto",
              borderRadius: {
                xs: "30px",
                sm: "60px"
              },
              padding: "10px 10px 10px 10px",
              width: {
                xs: "335px",
                sm: "520px",
                md: "740px"
              },
              maxWidth: {
                xs: "100%",
                sm: "none"
              },
            }}
          >
            {Array.from({ length: Math.floor(porcentProgress / 10) }).map((_, index) => (
              <Image 
                key={index}
                src="/icons/icon_orange_octopus.png" 
                alt="icone polvo" 
                width={70}
                height={70}
              />
            ))}
          </Box>
        </Box>
    )
}