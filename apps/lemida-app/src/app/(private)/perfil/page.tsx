"use client";

import { Box, Checkbox, Divider, FormControlLabel, TextField, Typography } from "@mui/material";
import { useUserRole } from "@/hooks/useUserRole";
import { useUserConsent } from "@/hooks/useUserConsent";
import { getAuth } from "@/lib/auth-storage";

const fieldSx = {
    width: {
        xs: "100%",
        md: "calc(50% - 10px)"
    }
};

const rowSx = {
    width: "100%",
    display: "flex",
    flexDirection: {
        xs: "column",
        md: "row"
    },
    gap: "20px"
};

export default function Profile() {
    const userData = getAuth()?.user;
    const { userRoleData, isLoading, error } = useUserRole(userData?.id ?? "");
    const {
        userConsent,
        isLoading: isLoadingConsent,
        error: consentError
    } = useUserConsent(userData?.id);

    const acceptedTerms = Boolean(userConsent);

    const consentLabel = isLoadingConsent
        ? "Carregando..."
        : consentError
            ? "Não foi possível consultar o aceite dos termos"
            : "Concordo com as políticas de privacidade e os termos da plataforma";

    const emptyText = isLoading
        ? "Carregando..."
        : error
            ? "Não foi possível carregar"
            : "Não encontrado";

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
                    Perfil
                </Typography>

                <Box
                    sx={{
                        width: {
                            xs: "100%",
                            md: "70%"
                        },
                        marginInline: "auto",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        gap: "20px"
                    }}
                >
                    <Box sx={rowSx}>
                        <TextField
                            label="Nome"
                            value={userData?.first_name ?? ""}
                            sx={fieldSx}
                            slotProps={{ input: { readOnly: true } }}
                        />

                        <TextField
                            label="Sobrenome"
                            value={userData?.last_name ?? ""}
                            sx={fieldSx}
                            slotProps={{ input: { readOnly: true } }}
                        />
                    </Box>

                    <TextField
                        label="E-mail"
                        value={userData?.email ?? ""}
                        sx={fieldSx}
                        slotProps={{ input: { readOnly: true } }}
                    />

                    <Divider sx={{ width: "100%", height: "25px", borderColor: "rgba(255, 255, 255, 0.6)" }} />

                    <Box sx={rowSx}>
                        <TextField
                            label="Curso matriculado"
                            value={userRoleData?.course_name ?? emptyText}
                            sx={fieldSx}
                            slotProps={{ input: { readOnly: true } }}
                        />

                        <TextField
                            label="Instituição"
                            value={userRoleData?.institution_name ?? emptyText}
                            sx={fieldSx}
                            slotProps={{ input: { readOnly: true } }}
                        />
                    </Box>

                    <FormControlLabel
                        sx={{ width: "100%", marginInline: 0 }}
                        control={
                            <Checkbox
                                checked={acceptedTerms}
                                disabled
                                sx={{ "&.Mui-checked.Mui-disabled": { color: "#1e2ea8" } }}
                            />
                        }
                        label={consentLabel}
                    />
                </Box>

                    
            </Box>
        </div>
    )
}