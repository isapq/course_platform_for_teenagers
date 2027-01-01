import { CourseRepository } from "../repositories/course.repository.js";
import { CourseExamRepository } from "../repositories/courseExam.repository.js";

export class CourseExamService {
    private courseRepository = new CourseRepository();
    private courseExamRepository = new CourseExamRepository();

    async findByCourseId(course_id: string) {
        if (typeof course_id !== "string" || !course_id.trim()) {
            throw new Error("O course_id é obrigatório.");
        }

        const existCourse = await this.courseRepository.findCourseById(course_id);

        if (!existCourse) {
            throw new Error("Não existe curso com esse ID.");
        }

        const courseExams = await this.courseExamRepository.findByCourseId(course_id);

        return {
            courseExams
        };
    }
}
