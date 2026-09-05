import "dotenv/config";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export async function authorize(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.headers["authorization"]?.split(" ")[1];
  const key = process.env.JWT_SECRECT;
  if (!key) {
    throw new Error("key could not be found");
  }
  if (!token) {
    throw new Error("token not found");
  }
  const isMatch = jwt.verify(token, key, {});
  if (!isMatch) {
    throw new Error("Unauthorized");
  }
  req.body.user = isMatch;
  return next();
}
