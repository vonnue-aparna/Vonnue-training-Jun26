import { Router } from "express";
import { requireAuth } from "../../middleware/auth_middleware.ts";
import { authController } from "./auth_controller.ts";

export const authRoutes = Router({ mergeParams: true });

authRoutes.post("/register", (req, res, next) => {
  authController.register(req, res).catch(next);
});

authRoutes.post("/login", (req, res, next) => {
  authController.login(req, res).catch(next);
});

authRoutes.get("/me", requireAuth, (req, res, next) => {
  authController.me(req, res).catch(next);
});
