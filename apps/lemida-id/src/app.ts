import express from "express";
import cors from "cors";
import authRouter from './routes/auth.routes.js';
import accessesCodeRouter from './routes/userAccessesCode.routes.js';
import userRoleRouter from "./routes/userRole.routes.js";
import storageRoutes from "./routes/storage.routes.js";
import dataCourseRouter from "./routes/dataCourse.routes.js";
import stepContentRouter from "./routes/stepContent.routes.js";
import interactionsRouter from "./routes/interactions.routes.js";
import stepProgressRouter from "./routes/stepProgress.routes.js";
import reportsRouter from "./routes/reports.routes.js";
import userConsentRouter from "./routes/userConsent.routes.js";
import institutionCodeRouter from "./routes/institutionCode.routes.js";
import courseExamRouter from "./routes/courseExam.routes.js";
import examQuestionRouter from "./routes/examQuestion.routes.js";
import examAnswerRouter from "./routes/examAnswer.routes.js";
import { handleError } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRouter);
app.use("/accessesCodeRouter", accessesCodeRouter);
app.use("/userRoleRouter", userRoleRouter);
app.use("/storage", storageRoutes);
app.use("/dataCourse", dataCourseRouter);
app.use("/stepContent", stepContentRouter);
app.use("/interactions", interactionsRouter);
app.use("/stepProgress", stepProgressRouter);
app.use("/reports", reportsRouter);
app.use("/userConsents", userConsentRouter);
app.use("/institutionCodes", institutionCodeRouter);
app.use("/courseExams", courseExamRouter);
app.use("/examQuestions", examQuestionRouter);
app.use("/examAnswers", examAnswerRouter);

app.use(handleError);

export default app;
