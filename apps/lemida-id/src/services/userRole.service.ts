import prisma from "../lib/prisma.js";
import { UserRepository } from "../repositories/user.repository.js";
import { UserRoleRepository } from "../repositories/userRole.repository.js";
import { CreateUserRoleByCode } from "../dtos/create-userRole.dto.js";
import { InstitutionRepository } from "../repositories/institution.repository.js";
import { UserCourseRepository } from "../repositories/userCourse.repository.js";
import { CourseRepository } from "../repositories/course.repository.js";
import { InstitutionCodeService } from "./institutionCode.service.js";

export class UserRoleService {
    private userRepository = new UserRepository();
    private userRoleRepository = new UserRoleRepository();
    private InstitutionRepository = new InstitutionRepository();
    private UserCourseRepository = new UserCourseRepository();
    private CourseRepository = new CourseRepository();
    private institutionCodeService = new InstitutionCodeService();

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

    async createRoleAndUserGroup(data: CreateUserRoleByCode) {
        const existUser = await this.userRepository.findById(data.user_id);

        if (!existUser) {
            throw new Error("Não existe usuário com esse ID.");
        };

        const { institution_id, course_id } = await this.institutionCodeService.validateCode(data.code);

        const existRole = await this.userRoleRepository.findRoleByUserId(data.user_id);

        if (existRole) {
            throw new Error("Usuário já está vinculado a uma instituição.");
        };

        const existUserCourse = await this.UserCourseRepository.findUserCourseByUserId(data.user_id);

        if (existUserCourse) {
            throw new Error("Usuário já está vinculado a um curso.");
        };

        // Se um dos dois falhar, nenhum é salvo
        return prisma.$transaction(async (tx) => {
            const newRole = await this.userRoleRepository.createRole(
                { user_id: data.user_id, institution_id },
                tx
            );

            const newUserCourse = await this.UserCourseRepository.createUserCourse(
                { user_id: data.user_id, course_id },
                tx
            );

            return {
                newRole,
                newUserCourse
            };
        });
    };
};