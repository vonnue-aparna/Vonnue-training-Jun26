import type { AuthenticatedRequest } from "../../types/auth.ts";
import { loginSchema, registerSchema } from "./auth.schema.ts";
import { AuthService } from "./auth.service.ts";
import type { Request, Response } from "express";

const authService = new AuthService();

export class AuthController {
  async register(request: Request, response: Response) {
    const validateInput = registerSchema.parse(request.body);
    const result = await authService.register(validateInput);
    response.status(201).json({ data: result });
  }
  async login(request: Request, response: Response) {
    const validateInput = loginSchema.parse(request.body);
    const result = await authService.login(validateInput);
    response.json({ data: result });
  }
  async me(request: Request, response: Response) {
    const authRequest = request as AuthenticatedRequest;
    const user = await authService.getCurrentUser(authRequest.user!.userId);
    response.json({ data: user });
  }
}
export const authController = new AuthController();
