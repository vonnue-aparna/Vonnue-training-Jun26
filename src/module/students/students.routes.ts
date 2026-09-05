import { Request, Response, Router } from "express";
import { StudentController } from "./students.controller";

const studentRoutes = Router();

export default studentRoutes;

studentRoutes.get("/", StudentController.list);

studentRoutes.get("/:id", StudentController.view);

studentRoutes.post("/", StudentController.create);

studentRoutes.patch("/:id", StudentController.update);

studentRoutes.delete("/:id", StudentController.delete);

studentRoutes.post("/:id/enroll", StudentController.enroll);

studentRoutes.delete("/:id/enroll/:courseId", StudentController.deroll);
