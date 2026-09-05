import { prisma } from "../../db/connect.ts";
import { type studentSchema } from "./student.schema.ts";

class studentRepository {
  async getStudents() {
    const students = await prisma.student.findMany({
      where: {},
    });
    return students;
  }

  async getUniqueStudent(id: number) {
    const student = await prisma.student.findUnique({
      where: {
        id: id,
      },
    });
    return student;
  }

  async addStudent(data: studentSchema) {
    await prisma.student.create({ data });
  }
}

export const repository = new studentRepository();
