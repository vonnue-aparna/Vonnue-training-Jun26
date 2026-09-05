import { prisma } from "../../db/connect.ts";
import { courseStruct } from "./course.schema.ts";

export async function create(body: any) {
  const result = courseStruct.safeParse(body);
  if (!result.success) {
    throw new Error("validation error");
  }
  const data = {
    title: result.data.title,
    code: result.data.code,
    capacity: result.data.capacity,
  };
  await prisma.course.create({ data });
}

export async function list(id: number) {
  const data = await prisma.course.findMany({
    where: {},
  });
  return data;
}
