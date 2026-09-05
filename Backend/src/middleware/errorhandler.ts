import { AppError } from "../utils/errors";
import { ZodError } from "zod";
import type { Request, Response, NextFunction } from "express";

export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (error instanceof AppError) {
    res.status(error.status).json({ success: false, message: error.message });
    return;
  } else if (error instanceof ZodError) {
    res.status(400).json({ success: false, message: "Validation error" });
    return;
  } else res.status(500).json({ success: false, message: "Server issue" });
}

export function notFoundHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  next(res.status(404).json({ success: false, message: "Not found" }));
}
