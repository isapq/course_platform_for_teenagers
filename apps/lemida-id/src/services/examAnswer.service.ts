import { ActionType } from "@prisma/client";
import { UserRepository } from "../repositories/user.repository.js";
import { ExamQuestionRepository } from "../repositories/examQuestion.repository.js";
import { ExamAnswerRepository } from "../repositories/examAnswer.repository.js";
import { InteractionsRepository } from "../repositories/interactions.repository.js";
import { calculateExamScore } from "../utils/calculateExamScore.js";
import { CreateExamAnswer } from "../dtos/create-examAnswer.dto.js";

export class ExamAnswerService {
    private userRepository = new UserRepository();
    private examQuestionRepository = new ExamQuestionRepository();
    private examAnswerRepository = new ExamAnswerRepository();
    private interactionsRepository = new InteractionsRepository();

    async saveExamAnswer(data: CreateExamAnswer) {
        const { user_id, exam_question_id, answer } = data ?? {};

        if (typeof user_id !== "string" || !user_id.trim()) {
            throw new Error("O user_id é obrigatório.");
        }

        if (typeof exam_question_id !== "string" || !exam_question_id.trim()) {
            throw new Error("O exam_question_id é obrigatório.");
        }

        if (typeof answer !== "string" || !answer.trim()) {
            throw new Error("A resposta é obrigatória.");
        }

        const existUser = await this.userRepository.findById(user_id);

        if (!existUser) {
            throw new Error("Não existe usuário com esse ID.");
        }

        const examQuestion = await this.examQuestionRepository.findById(exam_question_id);

        if (!examQuestion) {
            throw new Error("Não existe pergunta com esse ID.");
        }

        if (!examQuestion.options.includes(answer)) {
            throw new Error("A resposta não é uma das opções da pergunta.");
        }

        const finishedExam = await this.interactionsRepository.findInteractions({
            user_id,
            action: ActionType.finish_exam,
            course_exam_id: examQuestion.course_exam_id
        });

        if (finishedExam.length > 0) {
            throw new Error("Esta prova já foi finalizada.");
        }

        const examAnswer = await this.examAnswerRepository.saveExamAnswer({
            user_id,
            exam_question_id,
            answer
        });

        return {
            examAnswer
        };
    }

    async findExamScore(user_id: string, course_exam_id: string) {
        if (typeof user_id !== "string" || !user_id.trim()) {
            throw new Error("O user_id é obrigatório.");
        }

        if (typeof course_exam_id !== "string" || !course_exam_id.trim()) {
            throw new Error("O course_exam_id é obrigatório.");
        }

        const finishedExam = await this.interactionsRepository.findInteractions({
            user_id,
            action: ActionType.finish_exam,
            course_exam_id
        });

        if (finishedExam.length === 0) {
            throw new Error("Esta prova ainda não foi finalizada.");
        }

        const [dataQuestions, dataAnswers] = await Promise.all([
            this.examQuestionRepository.findCorrectAnswers(course_exam_id),
            this.examAnswerRepository.findByUserAndExam(user_id, course_exam_id)
        ]);

        return calculateExamScore(dataQuestions, dataAnswers);
    }
}
