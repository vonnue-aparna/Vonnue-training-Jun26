import { prisma } from "../../db/prisma";
import type { USER } from "../../generated/prisma/client";
import { ConflictError, UnauthorizedError } from "../../utils/error";
import { signToken } from "../../utils/jwt";
import { AuthRepository } from "./auth.repository";
import type { loginInput, registerInput } from "./auth.schemas";
import bcrypt from "bcrypt";

const repository = new AuthRepository();
function safeUser(user: USER) {
  const { passwordHash, ...safeUser } = user;
  void passwordHash;
  return safeUser;
}
export class AuthService {
  async register(input: registerInput) {
    const existUser = await repository.findUser(input.email);

    if (existUser) {
      throw new ConflictError("EMAIL_ALREADY_EXISTS", "Email already exist");
    }

    const passwordHash = await bcrypt.hash(input.password, 10);

    const user = await repository.register(input, passwordHash);

    return {
      user: safeUser(user),
      token: signToken({ userId: user.id }),
    };
  }

  async login(input: loginInput) {
    const user = await repository.findUser(input.email);

    if (!user) {
      throw new UnauthorizedError();
    }

    const isValid = await bcrypt.compare(input.password, user.passwordHash);

    if (!isValid) {
      throw new UnauthorizedError("Invalid password or email");
    }
    return {
      user: safeUser(user),
      token: signToken({ userId: user.id }),
    };
  }
}
