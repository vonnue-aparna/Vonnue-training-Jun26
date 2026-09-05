import express, { NextFunction } from "express";
import { studentRoute } from "./routes/students.routes";
import { courseRoute } from "./routes/course.routes";
import { Request, Response } from "express";

function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    console.log("error");
    console.log(err);

    return res.status(500).send("Internal server Error");
}

function logging(req: Request, res: Response, next: NextFunction) {
    console.log("request arrived");
    console.log("req method", req.method);

    next();
}

const app = express();

app.use(express.json());

app.use("/students", studentRoute);
app.use("/courses", courseRoute);

app.use(errorHandler);

app.listen(3000);
