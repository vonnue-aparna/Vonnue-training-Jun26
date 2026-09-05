import { registerSchema } from "./user.schema";
import { ValidationError } from "../../utils/errors";
import type { RegisterType } from "./user.schema";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";
import { signtoken } from "../../utils/jwt";

type userType = {
  email: string;
  id: number;
  passwordHash: string;
  createdAt: Date;
};
function toSafeUser(data: userType) {
  return {
    id: data.id,
    email: data.email,
  };
}
export class UserService {
  async register(data: RegisterType) {
    console.log("Service");
    const isExists = await prisma.user.findUnique({
      where: { email: data.email },
    });
    console.log(isExists);
    if (isExists) throw new ValidationError("Email already exists");
    const hashedPass = await bcrypt.hash(data.password, 10);
    console.log(hashedPass);
    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash: hashedPass,
      },
    });
    const token = signtoken({ id: user.id });
    console.log(user);
    return {
      data: toSafeUser(user),
      token,
    };
  }
  async login(data: RegisterType) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (!user) throw new ValidationError("Invalid email or password");
    const isOk = await bcrypt.compare(data.password, user.passwordHash);
    if (!isOk) throw new ValidationError("Invalid email or password");
    const token = signtoken({ id: user.id });
    return {
      data: toSafeUser(user),
      token,
    };
  }
  async getInfo(id: number) {
    console.log("before");
    const user = await prisma.user.findUnique({
      where: {
        id:id
      },
    });
    console.log("after");
    if (!user) throw new ValidationError("Invalid id");
    return {
      data: toSafeUser(user),
    };
  }
}
