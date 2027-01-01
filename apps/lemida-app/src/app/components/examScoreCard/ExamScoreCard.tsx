import { Box, Typography } from "@mui/material";

import { ExamScoreIcon } from "./ExamScoreIcon";
import { cardBox, scorePercentage, scoreText, scoreTitle } from "./styles";

type ExamScoreCardProps = {
    correctAnswers: number;
    totalQuestions: number;
    percentage: number;
};

export function ExamScoreCard({
    correctAnswers,
    totalQuestions,
    percentage
}: ExamScoreCardProps) {
    return (
        <Box sx={cardBox}>
            <ExamScoreIcon />

            <Box>
                <Typography sx={scoreTitle}>
                    Nota da prova
                </Typography>

                <Typography sx={scoreText}>
                    {correctAnswers} de {totalQuestions}{" "}
                    <Box component="span" sx={scorePercentage}>
                        ({percentage}%)
                    </Box>
                </Typography>
            </Box>
        </Box>
    );
}
