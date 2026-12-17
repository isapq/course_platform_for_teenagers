"use client";

import {
  Box, 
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

import theme from "@/theme";

const achievements = [
  {
    "title": "Explorador",
    "icon": ExploreIcon,
  },
  {
    "title": "Perfil Completo",
    "icon": VerifiedUserIcon,
  },
  {
    "title": "Diploma",
    "icon": SchoolIcon,
  }
];

export default function Home() {
  const isMd = useMediaQuery(theme.breakpoints.up("md"));
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const userData = getAuth()?.user;

  const {
    userRoleData,
    isLoading,
    error,
  } = useUserRole(userData?.id);

  const {
    mutateAsync: uploadStorageFile,
    isPending: isUploadingAvatar,
  } = useUploadStorageFile();

  const {
    mutateAsync: generateStorageFileSignedUrl,
  } = useGenerateStorageFileSignedUrl();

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
          gap: "90px"
        }}
      >

        {isLoading ? (
          <Loading />
        ) : (
          <Box
            sx={{
              backgroundColor: "#91C1FF",
              borderRadius: "10px",
              width: isMd ? "600px" : "90%",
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
                marginLeft: "20px"
              }}
            >
              <Typography variant="h1">
                {`${userData?.first_name.toUpperCase()} ${userData?.last_name.toUpperCase()}`}
              </Typography>

              <Typography variant="h3">
                {userRoleData?.course_name ?? "Curso não encontrado"}
              </Typography>

              <Typography variant="h3">
                TEM QUE BOTAR LÓGICA AINDA
              </Typography>
            </Box>
          </Box>
        )}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <Typography variant="h1">
            60% concluido
          </Typography>

          <Box
            sx={{
              bgcolor: "secondary.main",
              display: "flex",
              flexDirection: "row",
              borderRadius: "60px",
              padding: "10px 10px 10px 10px",
              width: {
                xs: "400px",
                sm: "520px",
                md: "740px"
              },
            }}
          >
            <Image 
              src="/icons/icon_orange_octopus.png" 
              alt="icone polvo" 
              width={70}
              height={70}
            />
            <Image 
              src="/icons/icon_orange_octopus.png" 
              alt="icone polvo"
              width={70}
              height={70}
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
        >
          <Typography variant="h1" sx={{ marginRight: "auto" }}>
            Conquistas:
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: { xs: "3px", md: "15px" }
            }}
          >
            {achievements.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <Box key={index} sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    backgroundColor: "#013597",
                    width: { xs: "130px", md: "250px"},
                    height: { xs: "120px", md: "250px"},
                    gap: "8px",
                    margin: "20px 0 50px 0",
                    padding: "8px",
                    borderRadius: "20px"
                  }}>
                    <IconComponent sx={{
                      width: { xs: "60px", md: "120px"}, 
                      height: { xs: "60px", md: "120px"}, 
                      color: "#f7f3f3",
                      paddingTop: isMd ? "40px" : "0"
                    }} />
                    <Typography sx={{ color: "#f7f3f3", fontSize: {xs: "15px", md: "25px"}}}>{item.title}</Typography>
                  </Box>
                );
              }
            )}
          </Box>
        </Box>
      </Box>
    </div>
  );
}
