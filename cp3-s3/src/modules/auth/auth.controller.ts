import type { Request, Response } from "express";
import { AuthService } from "./auth.services";
import type { loginInput, registerInput } from "./auth.schemas";

const authservice = new AuthService();

export class AuthController {
  async register(request: Request, response: Response) {
    const user = await authservice.register(request.body as registerInput);
    response.json({
      user,
    });
  }

  async login(request: Request, response: Response) {
    const user = await authservice.login(request.body as loginInput);
    response.json({
      user,
    });
  }
}

export const authController = new AuthController();
