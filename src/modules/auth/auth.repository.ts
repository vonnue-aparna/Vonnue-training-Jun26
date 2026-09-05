import { prisma } from "../../db/connect.ts";
import type { adminSchema } from "./auth.schema.ts";

class authRepository {
  async createUser(data: adminSchema) {
    await prisma.user.create({ data });
    return;
  }

  async getUser(email: string) {
    const data = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (!data) {
      throw new Error("User not found");
    }
    return data;
  }
}

export const repository = new authRepository();
