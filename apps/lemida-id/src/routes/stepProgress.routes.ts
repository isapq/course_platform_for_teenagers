import { Router, Request, Response } from "express";
import { StepProgressController } from "../controllers/stepProgress.controller.js";


const stepProgressRouter = Router();

const stepProgressController = new StepProgressController();

stepProgressRouter.post("/createStepProgress", (req: Request, res: Response) => {
    stepProgressController.createStepProgress(req, res);
});

stepProgressRouter.get("/findStepProgress", (req: Request, res: Response) => {
    stepProgressController.selectStepProgress(req, res);
});

export default stepProgressRouter;
