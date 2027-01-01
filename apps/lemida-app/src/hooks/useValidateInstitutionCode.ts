import { validateInstitutionCode } from "@/services/institutionCode";

export function useValidateInstitutionCode() {
    const handleValidateInstitutionCode = async (code: string) => {
        const response = await validateInstitutionCode(code.trim());

        return response;
    };

    return {
        validateInstitutionCode: handleValidateInstitutionCode,
    };
}
