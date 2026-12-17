import { CourseItemsRepository } from "../repositories/courseItems.repository.js";
import { StepsRepository } from "../repositories/steps.repository.js";
import { CourseRepository } from "../repositories/course.repository.js";

export class DataCourseService {
    private courseItemsRepository = new CourseItemsRepository();
    private stepsRepository = new StepsRepository();
    private courseRepository = new CourseRepository();

    async findDataCourse(course_id: string) {
        const course = await this.courseRepository.findCourseById(course_id);
        const courseItems = await this.courseItemsRepository.findByCourseId(course_id);
        const stepsCourse = await this.stepsRepository.findByCourseId(course_id);

        if (!course) {
            throw new Error("Não existe curso com esse ID.");
        }

        if (courseItems.length === 0) {
            throw new Error("Não existem itens vinculados a esse curso.");
        }

        if (stepsCourse.length === 0) {
            throw new Error("Não existem etapas vinculadas ao curso.");
        }

        const dataCourse = courseItems.map((item) => ({
            ...item,
            steps: stepsCourse.filter(
                (step) => step.course_item_id === item.id
            ),
        }));

        return {
            dataCourse
        };
    }
}
