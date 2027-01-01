import { Router, Request, Response } from "express";
import { StepProgressController } from "../controllers/stepProgress.controller.js";


const stepProgressRouter = Router();

const stepProgressController = new StepProgressController();

stepProgressRouter.post("/createStepProgress", (req: Request, res: Response) => {
    stepProgressController.createStepProgress(req, res);
});

stepProgressRouter.get("/findLastStepProgress", (req: Request, res: Response) => {
    stepProgressController.selectLastStepProgress(req, res);
});

stepProgressRouter.get("/getStepsProgress", (req: Request, res: Response) => {
    stepProgressController.getStepsProgress(req, res);
});

export default stepProgressRouter;
