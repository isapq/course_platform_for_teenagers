export const TERMS_CONSENT_TYPE = "privacy_policies_and_terms";
export const CONSENT_TYPES = [TERMS_CONSENT_TYPE];

export type CreateUserConsent = {
    user_id: string;
    type: string;
};
