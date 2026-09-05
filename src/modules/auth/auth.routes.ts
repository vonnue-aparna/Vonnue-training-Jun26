import { Router } from "express";
import { authController } from "./auth.controller";

export const AuthRouter = Router();

AuthRouter.post("/register", (req, res, next) => {
    authController.register(req, res).catch(next);
});
