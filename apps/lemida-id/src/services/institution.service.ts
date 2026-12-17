import { InstitutionRepository } from "../repositories/institution.repository.js";

export class UserRoleService {
    private institutionRepository = new InstitutionRepository();

    async findInstitution(institution_id: string) {
        const existInstitution = await this.institutionRepository.findInstitutionById(institution_id);

        if (!existInstitution) {
            throw new Error("Não existe instituição com esse ID.");
        };

        return {
            existInstitution
        };
    };
};