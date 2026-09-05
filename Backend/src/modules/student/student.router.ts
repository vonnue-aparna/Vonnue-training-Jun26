import { studentController } from "./student.controller";
import { Router } from "express";

export const studentRoutes = Router();

studentRoutes.get("/", (req, res, next) =>
  studentController.getAllStudents(req, res).catch(next),
);

studentRoutes.post("/", (req, res, next) =>
  studentController.createStudent(req, res).catch(next),
);

studentRoutes.get("/:id", (req, res, next) =>
  studentController.getStudentById(req, res).catch(next),
);

studentRoutes.patch("/:id", (req, res, next) =>
  studentController.updateStudent(req, res).catch(next),
);

studentRoutes.delete("/:id", (req, res, next) =>
  studentController.deleteStudnet(req, res).catch(next),
);
