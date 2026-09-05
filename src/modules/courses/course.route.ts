import { Router } from "express";
import { courseController } from "./course.controller";

export const courseRoute = Router();

courseRoute.get("/", (req, res, next) => {
    courseController.getCourses(req, res).catch(next);
});

courseRoute.get("/:id", (req, res, next) => {
    courseController.getCourseWithId(req, res).catch(next);
});

courseRoute.post("/", (req, res, next) => {
    console.log(req);
    courseController.createCourse(req, res).catch(next);
});
