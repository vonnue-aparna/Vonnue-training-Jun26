import Router from "express";
import { getHandler, registerHandler, loginHandler } from "./auth.controller";

export const authRouter = Router();

authRouter.post("/register", registerHandler);
authRouter.post("/login", loginHandler);
authRouter.get("/me", getHandler);
