import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export type AuthUser = {
  userId: string;
};

export type AuthenticatedRequest = Request & {
  user?: AuthUser;
};

type JwtPayload = AuthUser & jwt.JwtPayload;

export function signToken(payload: { userId: string}): string {
  return jwt.sign(payload, process.env.JWT_SECRET as jwt.Secret, {
    expiresIn: process.env.JWT_EXPIRES_IN as unknown as NonNullable<
      jwt.SignOptions["expiresIn"]
    >,
  });
}

export function verifyToken(token: string): AuthUser {
  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET as jwt.Secret,
  ) as unknown as JwtPayload;

  return {
    userId: decoded.userId,
  };
}
