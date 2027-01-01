import { Router, Request, Response } from "express";
import { UserConsentController } from "../controllers/userConsent.controller.js";


const userConsentRouter = Router();

const userConsentController = new UserConsentController();

userConsentRouter.post("/createUserConsent", (req: Request, res: Response) => {
    userConsentController.createUserConsent(req, res);
});

userConsentRouter.get("/findUserConsent", (req: Request, res: Response) => {
    userConsentController.findUserConsent(req, res);
});

export default userConsentRouter;
