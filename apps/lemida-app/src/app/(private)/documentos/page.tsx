"use client";

import { Box, Typography } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import { useGenerateCertificate } from "@/hooks/useGenerateReports";
import { getAuth } from "@/lib/auth-storage";
import { useState } from "react";
import { useModal } from "@/app/components/modal";

export default function documents() {
    const [ generatingCertificate, isGeneratingCertificate] = useState<boolean>(false);

    const { handleGenerateCertificate } = useGenerateCertificate();
    const userId = getAuth()?.user.id;
    const { openModal } = useModal();

    async function handleCertificate() {
        try {
            isGeneratingCertificate(true);

            if (!userId) throw new Error("Usuário não autenticado.");

            await handleGenerateCertificate(userId);
        } catch (err) {
            const message = err instanceof Error
                        ? err.message
                        : "Erro desconhecido ao buscar dados do curso.";

            openModal(message, 'info');
        } finally {
            isGeneratingCertificate(false);
        }
    }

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
                    alignItems: {
                        xs: "center",
                        md: "flex-start"
                    }
                }}
            >
                <Typography
                    sx={{
                        fontSize: "30px",
                        marginRight: "auto"
                    }}
                >
                    Documentos
                </Typography>

                <Box>
                    <Box
                        onClick={handleCertificate}
                        sx={{
                            width: {
                                xs: "270px",
                                md: "300px"
                            },
                            height: {
                                xs: "80px",
                                md: "100px"
                            },
                            backgroundColor: 
                                generatingCertificate ? '#4e915e'
                                : "#444fad"
                            ,
                            borderRadius: "10px",
                            color: "#fff",
                            display: "flex",
                            flexDirection: {
                                xs: "column",
                                md: "row"
                            },
                            alignItems: {
                                xs: "center",
                                md: "flex-start"
                            },
                            gap: {
                                xs: "5px",
                                md: "20px"
                            },
                            padding: "5px 15px 5px 15px",
                            paddingTop: {
                                xs: "20px",
                                md: "50px"
                            },
                            justifyContent: {
                                xs: "center",
                                md: "space-between"
                            },
                            cursor: "alias"
                        }}
                    >
                        <Typography
                            sx={{
                                justifyContent: "flex-start"
                            }}
                        >
                            {generatingCertificate ? 'GERANDO' : 'CERTIFICADO'}
                        </Typography>

                        <DownloadIcon 
                            sx={{
                                justifyContent: "flex-end"
                            }}
                        />
                    </Box>
                </Box>
            </Box>
        </div>
    )
}