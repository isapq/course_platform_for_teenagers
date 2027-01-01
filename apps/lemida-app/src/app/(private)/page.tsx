"use client";

import {
  Box, 
  Tooltip, 
  Typography,
  useMediaQuery
} from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import ExploreIcon from '@mui/icons-material/Explore';
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";

import { useUserRole } from "@/hooks/useUserRole";
import { getAuth } from "@/lib/auth-storage";
import { Loading } from "../components/Loading";
import { useUploadStorageFile, useGenerateStorageFileSignedUrl } from "@/hooks/useStorage";
import { useStepProgress } from "@/hooks/useStepProgress";
import { ProgressBox } from "../components/ProgressBox";
import { CardsConquist } from "../components/CardsConquist";
import { ExamScoreCard } from "../components/examScoreCard/ExamScoreCard";

import theme from "@/theme";
import { useDataCourse } from "@/hooks/useDataCourse";
import { useInteractions } from "@/hooks/useInteractions";
import { useExamScore } from "@/hooks/useExamScore";
import { findStepTitle } from "@/utils/findStepTitle";


export default function Home() {
  const isMd = useMediaQuery(theme.breakpoints.up("md"));
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [titleLastStep, setTitleLastStep] = useState("");

  const userData = getAuth()?.user;

  const {
    userRoleData,
    isLoading,
    error,
  } = useUserRole(userData?.id);

  const courseId = userRoleData?.course_id;

  const {
    mutateAsync: uploadStorageFile,
    isPending: isUploadingAvatar,
  } = useUploadStorageFile();

  const {
    mutateAsync: generateStorageFileSignedUrl,
  } = useGenerateStorageFileSignedUrl();

  const {
    stepProgressData,
    countSteps
  } = useStepProgress(undefined, userData?.id)

  const {
    dataCourse,
    countStepsDataCourse
  } = useDataCourse(courseId);

  const { interactions: finishedExams } = useInteractions({
    user_id: userData?.id,
    action: "finish_exam",
    course_id: courseId
  });

  const {
    examScore,
    error: examScoreError
  } = useExamScore(userData?.id, finishedExams[0]?.course_exam_id ?? undefined);

  useEffect(() => {
    const stepId = stepProgressData?.stepProgress?.step_id;

    if (!stepId) return;

    const title = findStepTitle(dataCourse, stepId);

    setTitleLastStep(title);
  }, [stepProgressData, dataCourse]);

  const porcentProgress = countStepsDataCourse > 0
    ? (countSteps / countStepsDataCourse) * 100
    : 0;


  async function handleExistAvatar() {
    if (!userData?.id) return;

    try {
      const response = await generateStorageFileSignedUrl(`avatars/${userData.id}/avatar`);

      setAvatarPreview(response.signedUrl);
    } catch (error) {
      console.error("Erro ao buscar avatar:", error);
    }
  }

  useEffect(() => {
    handleExistAvatar();
  }, [userData?.id]);

  async function handleSendAvatar(file: File) {
    if (!userData?.id) {
        throw new Error("Usuário não identificado.");
    }

    if (!file.type.startsWith("image/")) {
        throw new Error("Selecione um arquivo de imagem.");
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error("A imagem deve ter no máximo 5 MB.");
    }

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!extension || !["jpg", "jpeg", "png", "webp"].includes(extension)) {
        throw new Error("Formato de imagem não permitido.");
    }

    const filePath = `avatars/${userData.id}/avatar`;

    try {
      await uploadStorageFile({
        file,
        filePath,
      });

      setAvatarPreview(URL.createObjectURL(file));
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error("Erro:", error.response?.data);
      } else {
        throw new Error("Não foi possível enviar a imagem do avatar.");
      }
    }
  };

  return (
    <div>
      <Box
        component="main"
        sx={{
          bgcolor: "primary.main",
          borderRadius: "10px",
          padding: "30px 30px 30px 30px",
          display: "flex",
          flexDirection: "column",
          gap: "90px",
          marginTop: {
            xs: "-90px",
            md: "0"
          }
        }}
      >

        {isLoading ? (
          <Loading />
        ) : (
          <Box
            sx={{
              backgroundColor: "#91C1FF",
              borderRadius: "10px",
              width: isMd ? "600px" : "97%",
              height: "auto",
              display: "flex",
              flexDirection: isMd ? "row" : "column",
              alignItems: "center",
              padding: "10px 10px 10px 10px",
              margin: "10px 10px 10px 10px",
              marginInline: !isMd ? "auto" : "",
              marginTop: !isMd ? "180px" : "",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: isMd ? 100 : 200,
                height: isMd ? 100 : 200,
                cursor: "pointer",
              }}
            >
              <Image
                src={avatarPreview ?? "/images/usuario_sem_imagem_perfil.png"}
                alt="Avatar do usuário"
                width={isMd ? 100 : 200}
                height={isMd ? 100 : 200}
                unoptimized={Boolean(avatarPreview)}
                style={{
                  borderRadius: "10px",
                  objectFit: "cover",
                }}
              />

              <input 
                type="file"
                accept="image/jpeg,image/png,image/webp"
                disabled={isUploadingAvatar}
                onChange={async (event) => {
                  const file = event.target.files?.[0];

                  if (file) {
                      try {
                          await handleSendAvatar(file);
                      } catch (error) {
                          alert(
                              error instanceof Error
                                  ? error.message
                                  : "Erro ao enviar avatar."
                          );
                      }
                  }
                  event.target.value = "";
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  opacity: 0,
                  cursor: isUploadingAvatar ? "wait" : "pointer",
                  zIndex: 1,
                }}
              />
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: !isMd ? "7px" : "0",
                marginLeft: isMd ? "20px" : "0",
                marginTop: !isMd ? "20px" : "0"
              }}
            >
              <Typography variant="h1">
                {`${userData?.first_name.toUpperCase()} ${userData?.last_name.toUpperCase()}`}
              </Typography>

              <Typography variant="h3">
                {userRoleData?.course_name ?? "Curso não encontrado"}
              </Typography>

              {titleLastStep && (
                <Typography variant="h3">
                  Sua última lição foi {titleLastStep}
                </Typography>
              )}
            </Box>
          </Box>
        )}

        <ProgressBox />

        {examScore && (
          <ExamScoreCard
            correctAnswers={examScore.correctAnswers}
            totalQuestions={examScore.totalQuestions}
            percentage={examScore.percentage}
          />
        )}

        {examScoreError && (
          <Typography sx={{ textAlign: "center" }}>
            Não foi possível carregar a nota da prova.
          </Typography>
        )}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: {
              xs: "80px",
              md: "0"
            }
          }}
        >
          <Typography variant="h1" sx={{ marginRight: "auto" }}>
            Conquistas:
          </Typography>

          <CardsConquist />
        </Box>
      </Box>
    </div>
  );
}
