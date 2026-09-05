import type { Request, Response } from "express";
import type { AuthenticatedRequest } from "../../utils/jwt.ts";
import { loginSchema, registerSchema } from "./auth_schema.ts";
import { AuthService } from "./auth_service.ts";

const authService = new AuthService();

export class AuthController {
  async register(request: Request, response: Response) {
    const validatedInput = registerSchema.parse(request.body);
    const result = await authService.resgister(validatedInput);
    response.status(201).json({ data: result });
  }
  async login(request: Request, response: Response) {
    const validatedInput = loginSchema.parse(request.body);
    const result = await authService.login(validatedInput);
    response.json({ data: result });
  }
  async me(request: Request, response: Response) {
    const authRequest = request as unknown as AuthenticatedRequest;
    const user = await authService.getCurrentUser(authRequest.user!.userId);
    response.json({ data: user });
  }
}
export const authController = new AuthController();
