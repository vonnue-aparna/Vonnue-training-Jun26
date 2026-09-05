import { Router } from "express";
import { studentController } from "./student.controller";

export const studentRouter = Router();

studentRouter.get("/", (req, res, next) => {
    studentController.getStudents(req, res).catch(next);
});
studentRouter.get("/:id", (req, res, next) => {
    studentController.getStudent(req, res).catch(next);
});

studentRouter.post("/", (req, res, next) => {
    studentController.createStudent(req, res).catch(next);
});

studentRouter.delete("/:id", (req, res, next) => {
    studentController.deleteStudent(req, res).catch(next);
});

studentRouter.post("/:id/enroll", (req, res, next) => {
    studentController.enroll(req, res).catch(next);
});

studentRouter.delete("/:id/enroll/:courseId", (req, res, next) => {
    studentController.unenroll(req, res).catch(next);
});
