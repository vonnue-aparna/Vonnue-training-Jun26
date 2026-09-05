import jwt from "jsonwebtoken";
import type { AuthUser } from "../types/auth";
import { env } from "../config/env";

type JCustomJwtPayload = AuthUser & jwt.JwtPayload;

export function signToken(payload: { userId: string }): string {
  return jwt.sign(payload, env.JWT_SECERT as jwt.Secret, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

export function verifyToken(token: string): AuthUser {
  try {
    const decoded = jwt.verify(token, env.JWT_SECERT) as JCustomJwtPayload;

    return {
      userId: decoded.userId,
    };
  } catch (error) {
    throw error;
  }
}
