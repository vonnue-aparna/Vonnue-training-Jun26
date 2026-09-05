import jwt from "jsonwebtoken";
import type { AuthenticatedRequest,AuthUser } from "../types/types";

export function signtoken(payload: AuthUser) {
  const secret = process.env.JWT_SECRET as jwt.Secret;
  if (!secret) throw new Error("secret key not set");
  return jwt.sign(payload, secret);
}

export function verifyToken(token: string) {
  const secret = process.env.JWT_SECRET as jwt.Secret;
  if (!secret) throw new Error("secret key not set");
  const data= jwt.verify(token, secret);
  return data;
}
