import { UserRepository } from "../repositories/user.repository.js";
import { UserConsentRepository } from "../repositories/userConsent.repository.js";
import { CONSENT_TYPES, CreateUserConsent } from "../dtos/create-userConsent.dto.js";

export class UserConsentService {
    private userRepository = new UserRepository();
    private userConsentRepository = new UserConsentRepository();

    async createUserConsent(data: CreateUserConsent) {
        const { user_id, type } = data ?? {};

        this.validateConsentData(user_id, type);

        const existUser = await this.userRepository.findById(user_id);

        if (!existUser) {
            throw new Error("Não existe usuário com esse ID.");
        }

        const existConsent = await this.userConsentRepository.findByUserIdAndType(user_id, type);

        if (existConsent) {
            throw new Error("Este consentimento já foi registrado para o usuário.");
        }

        const userConsent = await this.userConsentRepository.createUserConsent({ user_id, type });

        return {
            userConsent
        };
    }

    async findUserConsent(user_id: string, type: string) {
        this.validateConsentData(user_id, type);

        const userConsent = await this.userConsentRepository.findByUserIdAndType(user_id, type);

        return {
            userConsent
        };
    }

    private validateConsentData(user_id: string, type: string) {
        if (typeof user_id !== "string" || !user_id.trim()) {
            throw new Error("O user_id é obrigatório.");
        }

        if (!CONSENT_TYPES.includes(type)) {
            throw new Error(`O type é inválido. Valores aceitos: ${CONSENT_TYPES.join(", ")}.`);
        }
    }
}
