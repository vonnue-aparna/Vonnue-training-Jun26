import type { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt";
import { UnauthorizedError } from "../utils/error";
import type { AuthenticatedRequest } from "../utils/jwt.ts";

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
    (request as unknown as AuthenticatedRequest).user = verifyToken(token);
    next();
  } catch {
    next(new UnauthorizedError());
  }
}

