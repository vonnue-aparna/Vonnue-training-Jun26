import express from "express";
import { studentRouter } from "./modules/student/student.route";
import morgan from "morgan";
import { courseRoute } from "./modules/courses/course.route";
import { AuthRouter } from "./modules/auth/auth.routes";

export const app = express();

app.use(express.json());
app.set("json spaces", 2);
app.use(morgan("dev"));
app.use("/students", studentRouter);
app.use("/courses", courseRoute);
app.use("/auth", AuthRouter);
