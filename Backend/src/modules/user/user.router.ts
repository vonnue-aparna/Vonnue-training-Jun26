import { Router } from "express";
import { userController } from "./user.controller";
import { requireAuth } from "../../middleware/requireAuth";

export const authRoutes = Router();

authRoutes.post("/register", (req, res, next) =>
  userController.registerUser(req, res).catch(next),
);

authRoutes.post("/login", (req, res, next) =>
  userController.loginUseer(req, res).catch(next),
);

authRoutes.get("/me", requireAuth, (req, res, next) =>
  userController.getInfo(req, res).catch(next),
);
