import { Router } from "express";
import { requireAuth } from "../../middleware/auth_middleware.ts";
import { studentController } from "./student_controller.ts";

export const studentRoutes = Router({ mergeParams: true });
studentRoutes.use(requireAuth);

studentRoutes.post("/", (req, res, next) => {
  studentController.create(req, res).catch(next);
});
