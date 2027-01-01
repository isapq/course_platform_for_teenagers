import { Router, Request, Response } from "express";
import { ExamAnswerController } from "../controllers/examAnswer.controller.js";


const examAnswerRouter = Router();

const examAnswerController = new ExamAnswerController();

examAnswerRouter.post("/saveExamAnswer", (req: Request, res: Response) => {
    examAnswerController.saveExamAnswer(req, res);
});

examAnswerRouter.get("/findExamScore", (req: Request, res: Response) => {
    examAnswerController.findExamScore(req, res);
});

export default examAnswerRouter;
