import { createRoleAndUserGroup } from "@/services/userRole";

export function useCreateRoleAndUserGroup() {
    const handleCreateRoleAndUserGroup = async (user_id: string, code: string) => {
        const response = await createRoleAndUserGroup(user_id, code.trim());

        return response;
    };

    return {
        createRoleAndUserGroup: handleCreateRoleAndUserGroup,
    };
}
