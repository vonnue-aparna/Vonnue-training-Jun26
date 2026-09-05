import { verifyToken } from "../utils/jwt";
import { Unauthorized } from "../utils/errors";
import type { Request, Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "../types/types";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer"))
      throw new Unauthorized("Unauthorized");
    const token = header.replace("Bearer ", "");
    console.log(token);
    const user=verifyToken(token);
    (req as AuthenticatedRequest).user!=user;
    next();
  } catch (err) {
    next(new Unauthorized("Unauthorized"));
  }
}
