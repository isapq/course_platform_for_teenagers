import { Box, Typography, useMediaQuery } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import theme from "@/theme";

type ExamCardProps = {
    courseExamsId: string,
    courseExamsTitle:  string,
    isFinished?: boolean
};

export function ExamCard({
    courseExamsId,
    courseExamsTitle,
    isFinished = false
}: ExamCardProps) {
    const router = useRouter();
    const isMd = useMediaQuery(theme.breakpoints.up("md"));

    return (
        <Box
            onClick={() => {
                if (!isFinished) {
                    router.push(`/exame?course_exam_id=${courseExamsId}`);
                }
            }}
            sx={{
                width: isMd ? "60%" : "105%",
                backgroundColor: "#a71717",
                borderRadius: "15px",
                display: "flex",
                flexDirection: "row",
                position: "relative",
                alignItems: "center",
                cursor: isFinished ? "default" : "pointer",
                opacity: isFinished ? 0.6 : 1,
                height: "155px",
                justifyContent: "space-between",
                padding: "20px 20px 20px 20px",
                marginBottom: !isMd ? "70px" : "0",
            }}
        >
            {isMd && (
                <Image
                    src={"/images/fogo_imagem_aprendizado1.png"}
                    alt="Imagem fogo"
                    width={300}
                    height={211}
                    style={{
                        position: "absolute",
                        right: "50px",
                        bottom: "10px",
                        width: "min(211px, 28%)",
                        height: "auto",
                        objectFit: "contain"
                    }}
                />
            )}

            <Box
                sx={{
                    marginLeft: "5%",
                    maxWidth: isMd ? "55%" : "none",
                }}
            >
                <Typography
                    sx={{
                        fontSize: isMd ? "30px" : "50px",
                        fontFamily: "-apple-system",
                        color: "#ffff"
                    }}
                >
                    {isMd ? courseExamsTitle ?? "Título da prova" : "Exame"}
                </Typography>

                {isFinished && (
                    <Typography sx={{ color: "#fff" }}>
                        Prova finalizada
                    </Typography>
                )}
            </Box>

            <ArrowForwardIcon
                sx={{
                    color: "#fff"
                }}
            />
        </Box>
    )
}