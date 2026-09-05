import type { Request, Response, NextFunction } from "express";
import { UnauthorizedError } from "../utilis/errors.ts";
import type { AuthenticatedRequest } from "../types/auth.ts";
import { verifyToken } from "../utilis/jwt.ts";

export function requireAuth(
  request: Request,
  _response: Response,
  next: NextFunction,
) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedError();
    }
    const token = authHeader.replace("Bearer ", "");
    (request as AuthenticatedRequest).user = verifyToken(token);
    next();
  } catch (errors) {
    next(new UnauthorizedError());
  }
}
