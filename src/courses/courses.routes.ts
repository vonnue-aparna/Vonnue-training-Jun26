import { Router } from "express";
import * as controller from "./courses.controller";
export const courseRouter = Router();

courseRouter.get("/", controller.getCourses);
courseRouter.post("/", controller.createCourse);
