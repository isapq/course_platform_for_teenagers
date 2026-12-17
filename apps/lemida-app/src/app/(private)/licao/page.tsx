"use client"

import { Box, FormControlLabel, Radio, Tabs, Tab, TextField, Typography, FormControl, FormLabel, RadioGroup, Button } from "@mui/material";
import { useSearchParams } from "next/navigation"
import { useGetContent } from "@/hooks/useGetContent";

import { Loading } from "@/app/components/Loading";
import { useEffect, useState } from "react";
import { generateStorageFileSignedUrl } from "@/services/storage";
import { useStepProgress } from "@/hooks/useStepProgress";
import Image from "next/image";
import { getAuth } from "@/lib/auth-storage";
import { useRouter } from "next/navigation";
import { useModal } from "@/app/components/modal";
import { info } from "console";
import { useMediaQuery } from "@mui/material";
import theme from "@/theme";

export default function licao() {
    const [selectedOption, setSelectedOption] = useState<string | null>(null)
    const [tab, setTab] = useState(0);
    const [answer, setAnswer] = useState("");
    const [checked, setChecked] = useState(false);
    const searchParams = useSearchParams();
    const step_id = searchParams.get("step_id")
    const { openModal } = useModal();

    const user_id = getAuth()?.user.id;

    const router = useRouter();

    const isMd = useMediaQuery(theme.breakpoints.up("md"));

    const {
        stepContentData,
        stepContentLoading,
        stepContentError
    } = useGetContent(step_id);

    const {
        loadStepProgress,
        newStepProgress
    } = useStepProgress(step_id, user_id);

    const contentData = stepContentData?.organizerContent ?? {};

    const allItemsSorted = Object.keys(contentData)
        .map(Number)
        .sort((a, b) => a - b)
        .flatMap(tabKey =>
            [...(contentData[tabKey] ?? [])]
                .sort((a, b) => a.order - b.order)
        );

    const countTab = [
        ...new Set(
            Object.values(contentData)
                .flat()
                .map(item => item.index_tab)
        )
    ].length;

    const currentItems = allItemsSorted.filter(
        item => item.index_tab === tab + 1
    );

    function LessonImage({ path }: { path: string }) {
        const [imageUrl, setImageUrl] = useState("");
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState(false);

        useEffect(() => {
            let cancelled = false;

            async function loadImage() {
                setLoading(true);
                setError(false);
                setImageUrl("");

                try {
                    const response = await generateStorageFileSignedUrl(path);

                    if (!cancelled) {
                        setImageUrl(response.signedUrl);
                    }
                } catch (error) {
                    console.error("Erro ao buscar imagem:", error);

                    if (!cancelled) {
                        setError(true);
                    }
                } finally {
                    if (!cancelled) {
                        setLoading(false);
                    }
                }
            }

            if (path) {
                loadImage();
            } else {
                setLoading(false);
                setError(true);
            }

            return () => {
                cancelled = true;
            };
        }, [path]);

        if (loading) {
            return <Loading />;
        }

        if (error || !imageUrl) {
            return (
                <Typography color="error">
                    Não foi possível carregar a imagem.
                </Typography>
            );
        }

        return (
            <Image
                src={imageUrl}
                alt="Imagem da lição"
                width={800}
                height={450}
                unoptimized
                style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "10px",
                    objectFit: "contain",
                }}
            />
        );
    }

    type CheckQuestionProps = {
        question: string;
        content: string;
        correctAnswer: string;
    };

    function CheckQuestion({
        question,
        content,
    }: CheckQuestionProps) {
        const [answer, setAnswer] = useState("");
        const [checked, setChecked] = useState(false);

        const questionData = JSON.parse(content);

        const options: string[] = questionData.options;
        const correctAnswer: string = questionData.correctAnswer;

        function verifyAnswer() {
            setChecked(true);
        }

        return (
            <FormControl sx={{ width: "100%" }}>
                <RadioGroup
                    value={answer}
                    onChange={(event) => {
                        setAnswer(event.target.value);
                        setChecked(false);
                    }}
                >
                    {options.map((option, index) => (
                        <FormControlLabel
                            key={index}
                            value={option}
                            control={
                                <Radio
                                    sx={{
                                        color: "#5d82b3",
                                        "&.Mui-checked": {
                                            color: "#003097",
                                        },
                                    }}
                                />
                            }
                            label={option}
                        />
                    ))}
                </RadioGroup>

                <Button
                    variant="contained"
                    onClick={verifyAnswer}
                    disabled={!answer}
                >
                    Verificar resposta
                </Button>

                {checked && (
                    <Typography
                        sx={{
                            color: answer === correctAnswer ? "success.main" : "error.main",
                            fontWeight: "bold",
                            mt: 1,
                        }}
                    >
                        {answer === correctAnswer
                            ? "Resposta correta!"
                            : "Resposta incorreta. Tente novamente."}
                    </Typography>
                )}
            </FormControl>
        );
    }

    async function handleCompleteActivity() {
        try {
            await newStepProgress();
        } catch (error) {
            const message = error instanceof Error
                ? error.response.data.message
                : "Ocorreu um erro inesperado.";

            console.error("Erro ao concluir a atividade:", message);

            openModal(message, "info");
        }

        router.push("/aprendizado");
    }

    return (
        <Box
            sx={{
                bgcolor: "primary.main",
                borderRadius: "10px",
                padding: "30px 30px 30px 30px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "90px",
            }}
        >
            <>
                <Tabs
                    value={tab}
                    onChange={(_, v) => setTab(v)}
                    variant="fullWidth"
                    sx={{
                        width: "100%",
                        marginTop: isMd ? "0" : "40px",
                        "& .MuiTabs-indicator": {
                            backgroundColor: "#003097",
                        },
                    }}
                >
                    {Array.from({ length: countTab }, (_, index) => (
                        <Tab
                            key={index}
                            label={`${index + 1}º`}
                            sx={{
                                color: "#5d82b3",
                                "&.Mui-selected": {
                                    color: "#020066",
                                },
                            }}
                        />
                    ))}
                </Tabs>
            </>
            
            {stepContentLoading && (
                <Loading/>
            )}

            {!stepContentLoading && contentData && (
                currentItems.map((item, index) => (
                    <Box
                        key={index}
                        sx={{
                            width: isMd ? "60%" : "99%"
                        }}
                    >
                        {item.type !== 'spacing' && (
                            <Typography
                                sx={{
                                    fontSize: isMd ? "40px" : "27px",
                                    fontWeight: "bold"
                                }}
                            >
                                {item.text}
                            </Typography>
                        )}

                        {item.type === "image" && (
                            <LessonImage
                                path={item.content}
                            />
                        )}

                        {item.type === 'reading' && (
                            <Box
                                sx={{
                                    width: isMd ? "90%" : "100%",
                                    marginLeft: isMd ? "6%" : "0",
                                    paddingTop: "25px"
                                }}
                            >
                                <Typography
                                    component={"div"}
                                    dangerouslySetInnerHTML={{ __html: item.content }}
                                />
                            </Box>
                        )}

                        {item.type === 'writing' && (
                            <TextField
                                multiline
                                fullWidth
                                minRows={4}
                                label={item.label}
                                sx={{
                                    width: "100%",
                                    "& .MuiInputBase-root": {
                                        height: "100px",
                                    },
                                }}
                            />
                        )}


                        {item.type === "check" && (
                            <CheckQuestion
                                key={item.id}
                                question={item.text}
                                content={item.content}
                            />
                        )}

                        {item.type === 'spacing' && (
                            <Box
                                sx={{
                                    border: "solid 1px #4375ff",
                                    backgroundColor: "#0030b3",
                                    borderRadius: "15px",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    width:"auto",
                                    padding: "2px 2px 2px 2px"
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: isMd ? "40px" : "22px",
                                        fontWeight: "bold",
                                        color: "#f5f5f5"
                                    }}
                                >
                                    {item.text}
                                </Typography>
                            </Box>
                        )}

                    </Box>
                ))
            )}

            {(countTab - 1) === tab ? (
                <Button
                    sx={{
                        backgroundColor: "#008f3b",
                        borderRadius: "90px",
                        width: "150px",
                        height: "150px",
                        color: "#ffffff",
                        marginBottom: isMd ? "0" : "60px"
                    }}
                    onClick={() => handleCompleteActivity()}
                >
                    Concluir atividade
                </Button>
            ) : (
                <Button
                    sx={{
                        backgroundColor: "#ffe600",
                        borderRadius: "90px",
                        width: "150px",
                        height: "150px",
                        color: "#000000",
                        marginBottom: isMd ? "0" : "60px"
                    }}
                    onClick={() => {
                        setTab(tab + 1);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                >
                    Avançar
                </Button>
            )}
        </Box>
    )
}