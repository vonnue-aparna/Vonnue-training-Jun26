import express, { Request, Response, NextFunction } from "express";
import { studentRouter } from "./students/students.routes";
import { courseRouter } from "./courses/courses.routes";
import { authenticate } from "./middlewaare/auth";
import { authRouter } from "./users/user.routes";
const app = express();
app.use(express.json());
app.use("/auth", authRouter);
app.use("/students", authenticate, studentRouter);
app.use("/courses", authenticate, courseRouter);
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    res.status(500).json({ message: "INTERNAL ERROR OCCURED" });
});
app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(404).json({ message: "PAGE NOT FOUND" });
});
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    res.status(500).json({ message: "INTERNAL ERROR OCCURED" });
});
app.listen(8080);
