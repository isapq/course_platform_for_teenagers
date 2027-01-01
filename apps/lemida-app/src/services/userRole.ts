import { api } from "./api";

export async function userRole(user_id: string) {
    const response = await api.get("userRoleRouter/findRole", {
        params: {
            user_id
        }
    });

    if (!response) {
        throw new Error("Erro ao tentar buscar a role do usuário.")
    };

    return response.data;
};

export async function createRoleAndUserGroup(user_id: string, code: string) {
    const response = await api.post("/userRoleRouter/createRoleAndUserGroup", {
        user_id,
        code,
    });

    return response.data;
}
