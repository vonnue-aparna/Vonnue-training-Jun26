import type { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../utils/error";
import type { AuthenticatedRequest } from "../types/auth";
import { verifyToken } from "../utils/jwt";

export function RequireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith(`Bearer `)) {
      return next(new UnauthorizedError());
    }

    const token = authHeader.replace(`Bearer `, "");
    (req as AuthenticatedRequest).user = verifyToken(token);
    next();
  } catch {
    next(new UnauthorizedError());
  }
}
