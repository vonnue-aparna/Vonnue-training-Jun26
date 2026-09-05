import { Router } from "express";
import { authController } from "./auth.controller.ts";
import { requireAuth } from "../../middleware/auth.middleware.ts";

export const authRoutes = Router();

authRoutes.post("/register", (req, res, next) => {
  authController.register(req, res).catch(next);
});

authRoutes.get("/me", requireAuth, (req, res, next) => {
  authController.me(req, res).catch(next);
});

authRoutes.post("/login", (req, res, next) => {
  authController.login(req, res).catch(next);
});
