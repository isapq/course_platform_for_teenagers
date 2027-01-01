import { api } from "./api";

export type InstitutionCodeResponse = {
    institution_id: string;
    institution_name: string;
};

export async function validateInstitutionCode(code: string) {
    const response = await api.get<InstitutionCodeResponse>(
        "/institutionCodes/validateCode",
        {
            params: {
                code,
            }
        }
    );

    return response.data;
}
