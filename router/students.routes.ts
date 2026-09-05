import { Router } from "express";

import {
  createStudentController,
  getStudentsController,
  getStudentByIdController,
  updateStudentController,
  deleteStudentController,
  enrollCourseController,
  unenrollCourseController,
} from "../controller/students.controller";

export const studentRouter = Router();

studentRouter.post("/", createStudentController);
studentRouter.get("/", getStudentsController);
studentRouter.get("/:id", getStudentByIdController);
studentRouter.patch("/:id", updateStudentController);
studentRouter.delete("/:id", deleteStudentController);
studentRouter.post("/:id/enroll", enrollCourseController);
studentRouter.delete("/:id/enroll/:courseId", unenrollCourseController);

export default studentRouter;
