import { Prisma } from "../../../generated/prisma/client.ts";
import { prisma } from "../../db/prisma.ts";

export class StudentRepository {
  async create(data: Prisma.StudentUncheckedCreateInput) {
    return prisma.student.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        dateOfBirth: data.dateOfBirth,
        enrollmentDate: data.enrollmentDate,
      },
    });
  }
  async findById(id: string) {
    return prisma.student.findUnique({
      where: { id: id },
    });
  }
}
