import { Prisma } from "../../generated/prisma/client.ts";
import type { Response } from "express";
import { ZodError } from "zod";

import { AppError } from "../utils/error.ts";

export function notFoundHandler(response: Response) {
  response.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: "Route not found",
    },
  });
}

export function errorHandler(error: unknown, response: Response) {
  if (error instanceof ZodError) {
    response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Request validation failed",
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
    if (error instanceof Prisma.PrismaClientInitializationError) {
    response.status(400).json({
      error: {
        code: "DATABASE_ERROR",
        message: "Database request failed",
      },
    });
    return;
  }
  response.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "An Unexpected Error Occured",
    },
  });
}
