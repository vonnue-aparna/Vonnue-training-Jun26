import {
  StudentCreateArgs,
  StudentDeleteArgs,
  StudentFindFirstArgs,
  StudentFindManyArgs,
  StudentUpdateArgs,
} from "../../db/prisma/models";
import { prisma } from "../../lib/prisma";

export class StudentRepository {
  static async findStudents(findClause: StudentFindManyArgs) {
    return prisma.student.findMany(findClause);
  }
  static async findOneStudent(findClause: StudentFindFirstArgs) {
    return prisma.student.findFirst(findClause);
  }
  static async addStudent(createClause: StudentCreateArgs) {
    return prisma.student.create(createClause);
  }
  static async updateStudent(updateClause: StudentUpdateArgs) {
    return prisma.student.update(updateClause);
  }
  static async deleteStudent(deleteClause: StudentDeleteArgs) {
    return prisma.student.delete(deleteClause);
  }
}
