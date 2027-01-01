import { api } from "./api";

export const TERMS_CONSENT_TYPE = "privacy_policies_and_terms";

export type UserConsent = {
    id: string;
    user_id: string;
    type: string;
    created_at: string;
    updated_at: string;
};

export async function findUserConsent(user_id: string, type: string) {
    const response = await api.get<{ userConsent: UserConsent | null }>(
        "/userConsents/findUserConsent",
        {
            params: {
                user_id,
                type,
            }
        }
    );

    return response.data;
}
