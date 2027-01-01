import { Router, Request, Response } from "express";
import { InteractionsController } from "../controllers/interactions.controller.js";


const interactionsRouter = Router();

const interactionsController = new InteractionsController();

interactionsRouter.post("/createInteraction", (req: Request, res: Response) => {
    interactionsController.createInteraction(req, res);
});

interactionsRouter.get("/findInteractions", (req: Request, res: Response) => {
    interactionsController.findInteractions(req, res);
});

export default interactionsRouter;
