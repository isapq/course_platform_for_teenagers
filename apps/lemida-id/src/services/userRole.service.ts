import { UserRepository } from "../repositories/user.repository.js";
import { UserRoleRepository } from "../repositories/userRole.repository.js";
import { CreateUserRole } from "../dtos/create-userRole.dto.js";
import { InstitutionRepository } from "../repositories/institution.repository.js";
import { UserCourseRepository } from "../repositories/userCourse.repository.js";
import { CourseRepository } from "../repositories/course.repository.js";

export class UserRoleService {
    private userRepository = new UserRepository();
    private userRoleRepository = new UserRoleRepository();
    private InstitutionRepository = new InstitutionRepository();
    private UserCourseRepository = new UserCourseRepository();
    private CourseRepository = new CourseRepository();

    async findRole(user_id: string) {
        const existUser = await this.userRepository.findById(user_id);

        if (!existUser) {
            throw new Error("Não existe usuário com esse ID.");
        };

        const existeRole = await this.userRoleRepository.findRoleByUserId(user_id);

        const existeUserCourse = await this.UserCourseRepository.findUserCourseByUserId(user_id);

        if (!existeRole) {
            throw new Error("Usuário não possui uma role cadastrada.")
        } else if (!existeUserCourse) {
            throw new Error("Usuário não possui uma user_course cadastrada.")
        }

        const dataInstitution = await this.InstitutionRepository.findInstitutionById(existeRole.institution_id);

        const dataCourse = await this.CourseRepository.findCourseById(existeUserCourse.course_id)

        return {
            institution_id: existeRole.institution_id,
            institution_name: dataInstitution?.name,
            course_id: dataCourse?.id,
            course_name: dataCourse?.name,
            course_is_active: dataCourse?.is_active
        };
    };

    async createRole(data: CreateUserRole) {
        const existUser = await this.userRepository.findById(data.user_id);

        if (!existUser) {
            throw new Error("Não existe usuário com esse ID.");
        };

        const newRole = await this.userRoleRepository.createRole(data);

        return {
            newRole
        };
    };
};