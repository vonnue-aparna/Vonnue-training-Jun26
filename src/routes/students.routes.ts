import { Router } from "express";
import {
    getAllHandler,
    getSingleHandler,
    createHandler,
    updateHandler,
    deleteHandler,
    unenrollHandler,
    enrollHandler,
} from "../controllers/student.controller";

export const studentRoute = Router();

studentRoute.get("/", getAllHandler);
studentRoute.get("/:id", getSingleHandler);
studentRoute.post("/", createHandler);
studentRoute.patch("/:id", updateHandler);
studentRoute.delete("/:id", deleteHandler);
studentRoute.delete("/:id/enroll/:courseId", unenrollHandler);
studentRoute.post("/:id/enroll", enrollHandler);
