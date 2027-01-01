import { Router, Request, Response } from "express";
import { InstitutionCodeController } from "../controllers/institutionCode.controller.js";


const institutionCodeRouter = Router();

const institutionCodeController = new InstitutionCodeController();

institutionCodeRouter.get("/validateCode", (req: Request, res: Response) => {
    institutionCodeController.validateCode(req, res);
});

export default institutionCodeRouter;
