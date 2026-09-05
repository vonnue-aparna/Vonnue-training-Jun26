import type { NextFunction, Request, Response } from "express";
import z, { ZodError } from "zod";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";

export async function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof PrismaClientKnownRequestError) {
    res.status(404).json({
      message: "Data not found",
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      message: "Data validation error",
      details: z.treeifyError(err),
    });
    return;
  }

  console.log(`error: ${err.name} message: ${err.message}`);
  res.status(500).json({
    message: "internal server error",
    error: err,
  });
  return next();
}

export function routeNotFound(req: Request, res: Response, next: NextFunction) {
  res.status(404).json({
    message: "route not found",
  });
  return next();
}
