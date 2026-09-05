// import type { Prisma } from "../../generated/prisma/client";

import { prisma } from "../../db/prisma";
import type { registerInput } from "./auth.schemas";

export class AuthRepository {
  async findUser(email: string) {
    return await prisma.uSER.findUnique({
      where: {
        email: email,
      },
    });
  }

  async register(input: registerInput, passwordHash: string) {
    return await prisma.uSER.create({
      data: {
        email: input.email,
        passwordHash,
      },
    });
  }
}
