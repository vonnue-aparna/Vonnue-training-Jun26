import { Router } from "express";
import { courseController } from "./course.controller.ts";

const courseRouter = Router();

courseRouter.get("/course", courseController.getCourse);

courseRouter.post("/course", courseController.createCourse);
