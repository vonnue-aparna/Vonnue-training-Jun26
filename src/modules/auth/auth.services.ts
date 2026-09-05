import "dotenv/config";
import type { adminSchema } from "./auth.schema.ts";
import { adminCred } from "./auth.schema.ts";
import bcrypt from "bcrypt";
import { repository } from "./auth.repository.ts";
import jwt from "jsonwebtoken";

export async function login(body: adminSchema) {
  const adminData = adminCred.safeParse(body);
  if (!adminData.success) {
    throw new Error("data validation failed");
  }
  const exist = await repository.getUser(adminData.data.email);

  const isMatch = bcrypt.compare(body.password, exist.password);
  if (!isMatch) {
    throw new Error("Unauthorized");
  }
  const key = process.env.JWT_SECRET;
  if (key == undefined) {
    throw new Error("Cannot fetch key");
  }
  const token = jwt.sign({ userId: exist?.id }, key, {
    expiresIn: "1h",
  });
  return token;
}

export async function register(body: adminSchema) {
  const adminData = adminCred.safeDecode(body);
  if (!adminData.success) {
    throw new Error("data validation failed");
  }
  const hashedPassword = bcrypt.hashSync(adminData.data.password, 10);
  const adminObj = {
    email: adminData.data.email,
    password: hashedPassword,
  };
  await repository.createUser(adminObj);
}
