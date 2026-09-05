import { Router } from "express";
import { CourseController } from "./courses.controller";

const courseRoutes = Router();

export default courseRoutes;

courseRoutes.get("/", CourseController.list);

courseRoutes.post("/", CourseController.create);
