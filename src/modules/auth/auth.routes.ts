import { Router } from "express";
import { authController } from "./auth.controller.ts";
import { authorize } from "../../middleware/authorization.ts";

export const authRouter = Router();

authRouter.post("/login", authController.loginController);

authRouter.post("/register", authController.registerController);

authRouter.get("/me", authorize, authController.meController);
