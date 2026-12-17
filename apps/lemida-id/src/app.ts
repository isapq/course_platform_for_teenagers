import express from "express";
import cors from "cors";
import authRouter from './routes/auth.routes.js';
import accessesCodeRouter from './routes/userAccessesCode.routes.js';
import userRoleRouter from "./routes/userRole.routes.js";
import dataCourseRouter from "./routes/dataCourse.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRouter);
app.use("/accessesCodeRouter", accessesCodeRouter);
app.use("/userRoleRouter", userRoleRouter);
app.use("/dataCourse", dataCourseRouter);

export default app;
