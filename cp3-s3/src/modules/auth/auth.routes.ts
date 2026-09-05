import { Router } from "express";
import { validatation } from "../../middleware/validation.middleware";
import { loginSchema, registerSchema } from "./auth.schemas";
import { authController } from "./auth.controller";

export const authRoutes = Router();

authRoutes.post(
  "/register",
  validatation({ body: registerSchema }),
  (request, response, next) => {
    authController.register(request, response).catch(next);
  },
);

authRoutes.post(
  "/login",
  validatation({ body: loginSchema }),
  (request, response, next) => {
    authController.login(request, response).catch(next);
  },
);
