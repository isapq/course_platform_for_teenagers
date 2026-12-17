"use client";

import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";
import HomeIcon from '@mui/icons-material/Home';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import WebStoriesIcon from '@mui/icons-material/WebStories';
import MilitaryTechIcon from "@mui/icons-material/MilitaryTech";
import PersonIcon from '@mui/icons-material/Person';
import { useState } from "react";
import { useRouter } from "next/navigation";

const menuItems = [
  { icon: HomeIcon, text: "Home", route: "/" },
  { icon: MenuBookIcon, text: "Aprendizado", route: "/aprendizado" },
  { icon: WebStoriesIcon, text: "Documentos", route: "/documentos" },
  { icon: MilitaryTechIcon, text: "Notas", route: "/notas" },
  { icon: PersonIcon, text: "Perfil", route: "/perfil" },
];

export default function Sidebar() {
    const [ expanded, setExpanded ] = useState(false);
    const theme = useTheme();
    const isMd = useMediaQuery(theme.breakpoints.up("md"));
    const router = useRouter();

    return (
        <Box
            onMouseEnter={() => setExpanded(true)}
            onMouseLeave={() => setExpanded(false)}
            sx={{
                background: "linear-gradient(135deg, #80B7FF 0%, #006FFF 100%)",
                height: {
                    md: "492px",
                    xs: "90px"
                },
                width: {
                    md: expanded ? "250px" : "59px",
                    xs: "90%"
                },
                transition: "width 0.1s ease",
                display: "flex",
                flexDirection: "column",
                borderRadius: "50px",
                alignItems: "center",
                justifyContent: "space-around",
                marginLeft: {
                    xs: "-2%",
                    md: "20px",
                },
                marginTop: "100px",
                position: {
                    xs: "fixed",
                    md: "relative"
                },
                bottom: {
                    xs: "16px",
                    md: "auto"
                },
                left: {
                    xs: "7%",
                    md: "auto"
                },
                zIndex: 1200,
            }}
          >
            {isMd && (
                <Image
                src={expanded ? "/images/povo_posicao_8_sem_fundo.png" : "/images/povo_posicao_7_sem_fundo.png"}
                alt="logo povo azul"
                width={150}
                height={105}
                style={{
                    marginTop: "-60px"
                }}
                />
            )}
    
            <Box
              sx={{
                display: "flex",
                flexDirection: {
                    md: "column",
                    xs: "row"
                },
                alignItems: "flex-start",
                justifyContent: "space-around",
                height: "100%",
                gap: {
                    xs: "20px",
                    md: ""
                },
                marginTop: {
                    xs: "20px",
                    md: ""
                }
              }}
            >
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Box
                            key={item.text}
                            sx={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: "20px",
                                transition: "transform 0.2s ease",
                                "&:hover": {
                                    transform: "scale(1.2)",
                                    cursor: "pointer",
                                },
                            }}
                            onClick={() => router.push(item.route)}
                        >
                        <Icon sx={{ width: {md: "36px", xs: "50px"}, height: {md: "36px", xs: "50px"} }} />

                        {expanded && isMd && (
                            <Typography variant="h3">
                            - {item.text}
                            </Typography>
                        )}
                        </Box>
                    );
                })}
            </Box>

        </Box>
    )
}