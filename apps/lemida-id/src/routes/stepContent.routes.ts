import { Router, Request, Response } from "express";
import { StepContentController } from "../controllers/stepContent.controller.js";


const stepContentRouter = Router();

const stepContentController = new StepContentController();

stepContentRouter.get("/findStepContent", (req: Request, res: Response) => {
    stepContentController.findStepContent(req, res);
});

export default stepContentRouter;
