import { type Request } from "express";
import { repository } from "./student.repository.ts";
import { studentStructure, type studentSchema } from "./student.schema.ts";
import { prisma } from "../../db/connect.ts";

export async function getall(req: Request) {
  const data = await repository.getStudents();
  return data;
}

export async function getOne(id: number) {
  const data = await repository.getUniqueStudent(id);
  return data;
}

export async function create(body: studentSchema) {
  const result = studentStructure.safeParse(body);
  if (!result.success) {
    throw new Error("validation error");
  }
  const studentObj = {
    first_name: result.data.first_name,
    last_name: result.data.last_name,
    email: result.data.email,
    date_of_birth: result.data.date_of_birth,
    enrollment_date: result.data.enrollment_date,
  };
  repository.addStudent(studentObj);
}

export async function update(id: number) {
  await prisma.student.update({
    where: {
      id: id,
    },
    data: {
      enrollmet: true,
    },
  });
}

export async function deleteStudent(id: number) {
  await prisma.student.delete({
    where: {
      id: id,
    },
  });
}
