import { Router } from "express";
import { studentController } from "./student.controller.ts";
import { authorize } from "../../middleware/authorization.ts";

export const studentRouter = Router();

studentRouter.get("/", studentController.allStudentController);

studentRouter.get("/:id", studentController.uniqueStudentController);

studentRouter.post("/", studentController.createStudent);

studentRouter.patch("/:id", studentController.updateStudent);

studentRouter.delete("/:id", studentController.deleteStudents);

studentRouter.post("/:id/enroll", studentController.enrollStudent);

studentRouter.delete(
  "/:id/enroll/:courseId",
  studentController.deleteEnrolledStudent,
);
