import { UserRoleService } from "../services/userRole.service.js";
import { Request, Response } from "express";

export class UserRoleController {
    private userRoleService = new UserRoleService();

    async findUserRole(req: Request, res: Response) {
        try {
            const { user_id } = req.query;

            if (typeof user_id !== "string" || !user_id.trim()) {
                return res.status(400).json({
                    message: "O user_id é obrigatório."
                });
            }

            const roleAndData = await this.userRoleService.findRole(user_id);

            return res.status(200).json(roleAndData);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(400).json({
                    message: error.message
                });
            }

            return res.status(500).json({
                message: "Erro interno ao tentar procurar role."
            });
        }
    }

    async createRoleAndUserGroup(req: Request, res: Response) {
        try {
            const { user_id, code } = req.body ?? {};

            if (typeof user_id !== "string" || !user_id.trim()) {
                return res.status(400).json({
                    message: "O user_id é obrigatório."
                });
            }

            const newRoleAndUserGroup = await this.userRoleService.createRoleAndUserGroup({ user_id, code });

            return res.status(201).json(newRoleAndUserGroup);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(400).json({
                    message: error.message
                });
            }

            return res.status(500).json({
                message: "Erro interno ao tentar criar role e user_course."
            });
        }
    }
}
