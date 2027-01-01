import { Router, Request, Response } from "express";
import { UserRoleController } from "../controllers/userRole.controller.js";


const userRoleRouter = Router();

const userRoleController = new UserRoleController();

userRoleRouter.get("/findRole", (req: Request, res: Response) => {
    userRoleController.findUserRole(req, res);
});

userRoleRouter.post("/createRoleAndUserGroup", (req: Request, res: Response) => {
    userRoleController.createRoleAndUserGroup(req, res);
});

export default userRoleRouter;
