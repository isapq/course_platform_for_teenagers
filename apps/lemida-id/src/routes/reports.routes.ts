import { Router } from "express";
import { ReportsController } from "../controllers/report.controller.js";

const reportsRouter = Router();
const userReportsController = new ReportsController();

reportsRouter.get(
    "/generateCertificate/:user_id",
    userReportsController.generateCertificate.bind(userReportsController)
);

export default reportsRouter;