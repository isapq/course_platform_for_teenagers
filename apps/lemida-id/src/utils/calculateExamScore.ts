type QuestionData = {
    id: string;
    correct_answer: string;
};

type AnswerData = {
    exam_question_id: string;
    answer: string;
};

export function calculateExamScore(
    dataQuestions: QuestionData[],
    dataAnswers: AnswerData[]
) {
    const answersByQuestion = new Map(
        dataAnswers.map((item) => [item.exam_question_id, item.answer])
    );

    const correctAnswers = dataQuestions.filter(
        (question) => answersByQuestion.get(question.id) === question.correct_answer
    ).length;

    const totalQuestions = dataQuestions.length;

    const percentage = totalQuestions > 0
        ? Math.round((correctAnswers / totalQuestions) * 100)
        : 0;

    return {
        correctAnswers,
        totalQuestions,
        percentage
    };
}
