import { Router } from "express";
import * as controller from "./users.controller";
export const authRouter = Router();

authRouter.post("/register", controller.registerUser);
authRouter.post("/login", controller.loginUser);
