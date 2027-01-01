import { InstitutionCodeRepository } from "../repositories/institutionCode.repository.js";

export class InstitutionCodeService {
    private institutionCodeRepository = new InstitutionCodeRepository();

    async validateCode(code: string) {
        if (typeof code !== "string" || !code.trim()) {
            throw new Error("O code é obrigatório.");
        }

        const institutionCode = await this.institutionCodeRepository.findActiveByCode(code.trim());

        if (!institutionCode) {
            throw new Error("Código da instituição inválido ou inativo.");
        }

        return {
            institution_id: institutionCode.institution.id,
            institution_name: institutionCode.institution.name,
            course_id: institutionCode.course_id
        };
    }
}
