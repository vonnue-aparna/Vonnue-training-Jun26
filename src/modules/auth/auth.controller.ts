import type { NextFunction, Request, Response } from "express";
import { login, register } from "./auth.services.ts";

class authentication {
  async loginController(req: Request, res: Response, next: NextFunction) {
    const token = await login(req.body);
    res.status(200).json({
      message: "user logged-in",
    });
    res.cookie("jwt", token, {
      maxAge: 60 * 60,
      httpOnly: true,
      sameSite: true,
    });
  }
  async registerController(req: Request, res: Response, next: NextFunction) {
    await register(req.body);
    res.status(201).json({
      message: "user created",
    });
  }
  async meController(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({
      message: {
        user: "admin",
        userId: req.body.user.userId,
      },
    });
  }
}

export const authController = new authentication();
