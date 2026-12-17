import { Router, Request, Response } from "express";
import { DataCourseController } from "../controllers/dataCourse.controller.js";


const dataCourseRouter = Router();

const dataCourseController = new DataCourseController();

dataCourseRouter.get("/findDataCourse", (req: Request, res: Response) => {
    dataCourseController.findDataCourse(req, res);
});

export default dataCourseRouter;
