import { createInteraction } from "@/services/interactions";
import { useEffect, useState } from "react";
import { action } from "@/types/action";

export function useInteractions() {
    const handleNewInteraction = async (
        step_id: string, 
        user_id: string,
        action: action
    ) => {
        const response = createInteraction(step_id, user_id, action);

        return response;
    }

    return {
        newInteraction: handleNewInteraction,
    };
}