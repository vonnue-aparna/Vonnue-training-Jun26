import type { User } from "../../../generated/prisma/client.ts";
import bcrypt from "bcrypt";
import { prisma } from "../../db/prisma.ts";
import { ConflictError, UnauthorizedError } from "../../utils/error.ts";
import { signToken } from "../../utils/jwt.ts";
import type { LoginInput, RegisterInput } from "./auth_schema.ts";


function toSafeUser(user: User) {
  const { passwordHash, ...safeUser } = user;
  void passwordHash;
  return safeUser;
}

export class AuthService {
  async resgister(input: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email },
    });
    if (existingUser) {
      throw new ConflictError("EMAIL_ALREADY_EXISTS", "Email already exists");
    }
    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await prisma.user.create({
      data: {
        email: input.email,
        passwordHash,
      },
    });
    return {
      user: toSafeUser(user),
      token: signToken({ userId: user.id}),
    };
  }
  async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
    });
    if (!user) {
      throw new UnauthorizedError("Invalid email or password");
    }
    const isPasswordValid = await bcrypt.compare(
      input.password,
      user.passwordHash,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedError("Invalid email or password");
    }
    return {
      user: toSafeUser(user),
      token: signToken({ userId: user.id}),
    };
  }
  async getCurrentUser(userId: string) {
    const user = await prisma.user.findUniqueOrThrow({
      where: { id: userId },
    });
    return toSafeUser(user);
  }
}
