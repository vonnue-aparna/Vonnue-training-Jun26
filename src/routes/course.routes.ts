import { Router } from "express";
import { listHandler, createHandler } from "../controllers/course.controller";

export const courseRoute = Router();

courseRoute.get("/", listHandler);
courseRoute.post("/", createHandler);
