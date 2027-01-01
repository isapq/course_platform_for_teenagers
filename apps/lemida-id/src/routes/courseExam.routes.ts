import { Router, Request, Response } from "express";
import { CourseExamController } from "../controllers/courseExam.controller.js";


const courseExamRouter = Router();

const courseExamController = new CourseExamController();

courseExamRouter.get("/findByCourseId", (req: Request, res: Response) => {
    courseExamController.findByCourseId(req, res);
});

export default courseExamRouter;
