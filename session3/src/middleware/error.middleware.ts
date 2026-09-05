import type { NextFunction, Request, Response } from "express";
import { ZodError, z } from "zod";
import { AppError } from "../utilis/errors.ts";
import { env } from "../config/env.ts";

export function notFoundHandler(
  _request: Request,
  response: Response,
  _next: NextFunction,
) {
  response
    .status(404)
    .json({ error: { code: "NOT_FOUND", message: "Route not found" } });
}
export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction,
) {
  if (error instanceof ZodError) {
    response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Request validation failed",
        details: z.flattenError(error),
      },
    });
    return;
  }
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      error: {
        code: error.code,
        message: error.message,
      },
    });
    return;
  }

  response.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message:
        env.NODE_ENV === "production"
          ? "An unexpected error has occured"
          : error instanceof Error
            ? error.message
            : "An unexpected error occured",
    },
  });
}
