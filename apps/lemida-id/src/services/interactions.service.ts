import { ActionType } from "@prisma/client";
import { InteractionsRepository } from "../repositories/interactions.repository.js";
import { CourseExamRepository } from "../repositories/courseExam.repository.js";
import { CreateInteraction, FindInteractions } from "../dtos/interaction.dto.js";

export class InteractionsService {
    private interactionsRepository = new InteractionsRepository();
    private courseExamRepository = new CourseExamRepository();

    async createInteraction(data: CreateInteraction) {
        const { step_id, user_id, action } = data;

        if (!user_id || !action) {
            throw new Error("Não foi possível criar a interação por falta de dados.");
        }

        this.validateAction(action);

        if (action === ActionType.finish_exam) {
            return this.createFinishExam(data);
        }

        if (!step_id) {
            throw new Error("O step_id é obrigatório para essa ação.");
        }

        const interaction = await this.interactionsRepository.newInteraction(data);

        return {
            interaction
        };
    }

    async findInteractions(filters: FindInteractions) {
        if (typeof filters.user_id !== "string" || !filters.user_id.trim()) {
            throw new Error("O user_id é obrigatório.");
        }

        this.validateAction(filters.action);

        const interactions = await this.interactionsRepository.findInteractions(filters);

        return {
            interactions
        };
    }

    private async createFinishExam({ user_id, course_exam_id }: CreateInteraction) {
        if (!course_exam_id) {
            throw new Error("O course_exam_id é obrigatório para finalizar a prova.");
        }

        const courseExam = await this.courseExamRepository.findById(course_exam_id);

        if (!courseExam) {
            throw new Error("Não existe prova com esse ID.");
        }

        const action = ActionType.finish_exam;

        const [existInteraction] = await this.interactionsRepository.findInteractions({
            user_id,
            action,
            course_exam_id
        });

        if (existInteraction) {
            return {
                interaction: existInteraction
            };
        }

        const interaction = await this.interactionsRepository.newInteraction({
            user_id,
            action,
            course_id: courseExam.course_id,
            course_exam_id
        });

        return {
            interaction
        };
    }

    private validateAction(action: ActionType) {
        if (!Object.values(ActionType).includes(action)) {
            throw new Error("Ação inválida.");
        }
    }
}
