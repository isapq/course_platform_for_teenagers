"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    Box,
    Button,
    FormControlLabel,
    Radio,
    RadioGroup,
    Tab,
    Tabs,
    Typography,
    useMediaQuery
} from "@mui/material";

import { Loading } from "@/app/components/Loading";
import { useModal } from "@/app/components/modal";
import { useExamQuestions } from "@/hooks/useExamQuestions";
import { useInteractions } from "@/hooks/useInteractions";
import { useSaveExamAnswer } from "@/hooks/useSaveExamAnswer";
import { getAuth } from "@/lib/auth-storage";
import theme from "@/theme";
import {
    mainBox,
    navigationBox,
    navigationButton,
    questionBox,
    questionTitle,
    radioStyle,
    tabsStyle,
    tabStyle
} from "./styles";

export default function Exam() {
    const [tab, setTab] = useState(0);
    const [lastUnlockedTab, setLastUnlockedTab] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [isFinishing, setIsFinishing] = useState(false);
    const [savedAnswers, setSavedAnswers] = useState<Record<string, string>>({});

    const router = useRouter();
    const searchParams = useSearchParams();
    const courseExamId = searchParams.get("course_exam_id");

    const { examQuestions, isLoading, error } = useExamQuestions(courseExamId);
    const userId = getAuth()?.user?.id;

    const {
        newInteraction,
        hasInteraction: isExamFinished,
        interactionsLoading,
        interactionsError
    } = useInteractions({
        user_id: userId,
        action: "finish_exam",
        course_exam_id: courseExamId ?? undefined
    });

    const { saveExamAnswer, isSaving } = useSaveExamAnswer();
    const { openModal } = useModal();

    const isMd = useMediaQuery(theme.breakpoints.up("md"));

    const question = examQuestions[tab];
    const isBlocked = isSaving || isFinishing;
    const isFirstQuestion = tab === 0;
    const isLastQuestion = tab === examQuestions.length - 1;
    const isAnswered = Boolean(question && answers[question.id]);

    function handleSelectAnswer(questionId: string, option: string) {
        setAnswers((previous) => ({ ...previous, [questionId]: option }));
    }

    async function saveCurrentAnswer() {
        const answer = answers[question.id];

        if (!answer || answer === savedAnswers[question.id]) {
            return true;
        }

        if (!userId) {
            openModal("Entre novamente para continuar a prova.", "error");
            return false;
        }

        try {
            await saveExamAnswer(userId, question.id, answer);
            setSavedAnswers((previous) => ({ ...previous, [question.id]: answer }));
            return true;
        } catch (err) {
            openModal(
                err instanceof Error ? err.message : "Erro ao salvar a resposta.",
                "error"
            );
            return false;
        }
    }

    async function handleChangeTab(newTab: number) {
        const saved = await saveCurrentAnswer();

        if (!saved) return;

        setTab(newTab);
        setLastUnlockedTab(Math.max(lastUnlockedTab, newTab));
    }

    async function handleFinish() {
        if (!userId || !courseExamId) {
            openModal("Entre novamente para finalizar a prova.", "error");
            return;
        }

        const saved = await saveCurrentAnswer();

        if (!saved) return;

        setIsFinishing(true);

        try {
            await newInteraction(null, userId, "finish_exam", {
                course_exam_id: courseExamId
            });

            openModal("Prova finalizada! Suas respostas foram salvas.", "success");
            router.push("/aprendizado");
        } catch (err) {
            openModal(
                err instanceof Error ? err.message : "Erro ao finalizar a prova.",
                "error"
            );
            setIsFinishing(false);
        }
    }

    if (isLoading || interactionsLoading) {
        return (
            <Box component="main" sx={mainBox}>
                <Loading />
            </Box>
        );
    }

    if (isExamFinished) {
        return (
            <Box component="main" sx={mainBox}>
                <Typography>Você já finalizou esta prova.</Typography>

                <Button
                    variant="contained"
                    onClick={() => router.push("/aprendizado")}
                    sx={navigationButton}
                >
                    Voltar para o aprendizado
                </Button>
            </Box>
        );
    }

    if (error || interactionsError || !question) {
        return (
            <Box component="main" sx={mainBox}>
                <Typography color="error">
                    {error ?? interactionsError ?? "Nenhuma pergunta encontrada para esta prova."}
                </Typography>
            </Box>
        );
    }

    return (
        <Box component="main" sx={{
            ...mainBox,
            width: {
                md: "70%"
            },
            marginLeft: {
                md: "12%"
            }
        }}>
            <Tabs
                value={tab}
                onChange={(_, newTab) => handleChangeTab(newTab)}
                variant={isMd ? "fullWidth" : "scrollable"}
                sx={tabsStyle}
            >
                {examQuestions.map((item, index) => (
                    <Tab
                        key={item.id}
                        label={`${index + 1}º`}
                        disabled={isBlocked || index > lastUnlockedTab}
                        sx={tabStyle}
                    />
                ))}
            </Tabs>

            <Box sx={questionBox}>
                <Typography component="h1" sx={questionTitle}>
                    {question.question_title}
                </Typography>

                {question.description && (
                    <Typography>{question.description}</Typography>
                )}

                <RadioGroup
                    aria-label={question.question_title}
                    value={answers[question.id] ?? ""}
                    onChange={(event) => handleSelectAnswer(question.id, event.target.value)}
                >
                    {question.options.map((option) => (
                        <FormControlLabel
                            key={option}
                            value={option}
                            control={<Radio sx={radioStyle} />}
                            disabled={isBlocked}
                            label={option}
                        />
                    ))}
                </RadioGroup>

                <Box sx={navigationBox}>
                    <Button
                        variant="contained"
                        onClick={() => handleChangeTab(tab - 1)}
                        disabled={isFirstQuestion || isBlocked}
                        sx={navigationButton}
                    >
                        Voltar
                    </Button>

                    <Button
                        variant="contained"
                        onClick={() => isLastQuestion ? handleFinish() : handleChangeTab(tab + 1)}
                        disabled={!isAnswered || isBlocked}
                        sx={navigationButton}
                    >
                        {isLastQuestion ? "Finalizar" : "Próximo"}
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}
