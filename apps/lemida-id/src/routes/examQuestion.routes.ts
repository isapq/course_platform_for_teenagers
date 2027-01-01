import { Router, Request, Response } from "express";
import { ExamQuestionController } from "../controllers/examQuestion.controller.js";


const examQuestionRouter = Router();

const examQuestionController = new ExamQuestionController();

examQuestionRouter.get("/findByCourseExamId", (req: Request, res: Response) => {
    examQuestionController.findByCourseExamId(req, res);
});

export default examQuestionRouter;
