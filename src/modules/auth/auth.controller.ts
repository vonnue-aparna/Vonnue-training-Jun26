import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { AuthRegisterSchema } from "./auth.schema";
import { SignToken } from "../../utils/jwt";

const authService = new AuthService();

export class AuthController {
    async register(req: Request, res: Response) {
        const user = AuthRegisterSchema.parse(req.body);
        const token = SignToken(user);
        res.status(201).json({ data: user, token: token });
    }
}

export const authController = new AuthController();
