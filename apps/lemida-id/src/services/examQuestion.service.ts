import { CourseExamRepository } from "../repositories/courseExam.repository.js";
import { ExamQuestionRepository } from "../repositories/examQuestion.repository.js";

export class ExamQuestionService {
    private courseExamRepository = new CourseExamRepository();
    private examQuestionRepository = new ExamQuestionRepository();

    async findByCourseExamId(course_exam_id: string) {
        if (typeof course_exam_id !== "string" || !course_exam_id.trim()) {
            throw new Error("O course_exam_id é obrigatório.");
        }

        const existCourseExam = await this.courseExamRepository.findById(course_exam_id);

        if (!existCourseExam) {
            throw new Error("Não existe prova com esse ID.");
        }

        const examQuestions = await this.examQuestionRepository.findByCourseExamId(course_exam_id);

        return {
            examQuestions
        };
    }
}
