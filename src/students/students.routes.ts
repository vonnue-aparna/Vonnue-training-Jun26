import { Router } from "express";
import * as controller from "./students.controller";
export const studentRouter = Router();

studentRouter.get("/", controller.getStudents);
studentRouter.get("/:id", controller.getStudentsById);
studentRouter.post("/:id/enroll", controller.enrollStudent);
studentRouter.delete("/:id/enroll/:courseId", controller.unenrollStudent);
studentRouter.post("/", controller.createStudent);
studentRouter.patch("/:id", controller.patchStudents);
studentRouter.delete("/:id", controller.deleteStudentById);
