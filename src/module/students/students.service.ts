import z from "zod";
import {
  StudentCreateArgs,
  StudentDeleteArgs,
  StudentFindManyArgs,
  StudentFindUniqueArgs,
  StudentUpdateArgs,
} from "../../db/prisma/models";
import { StudentRepository } from "./students.repository";
import { createStudentSchema, editStudentSchema } from "./students.schema";

export class StudentService {
  static async listStudent() {
    const findClause: StudentFindManyArgs = {};
    return StudentRepository.findStudents(findClause);
  }
  static async getStudent(id: string) {
    const findClause: StudentFindUniqueArgs = {
      where: {
        id: id,
      },
    };
    return StudentRepository.findOneStudent(findClause);
  }
  static async createStudent(student: z.infer<typeof createStudentSchema>) {
    const createClause: StudentCreateArgs = {
      data: {
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        dateOfBirth: student.dateOfBirth,
        enrollmentDate: student.enrollmentDate,
        courses: {
          connect: student.enrolledCourse?.map((id) => ({ id: id })),
        },
      },
    };
    return StudentRepository.addStudent(createClause);
  }
  static async updateStudent(
    student: z.infer<typeof editStudentSchema>,
    id: string,
  ) {
    const updateClause: StudentUpdateArgs = {
      where: {
        id: id,
      },
      data: {
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        dateOfBirth: student.dateOfBirth,
        enrollmentDate: student.enrollmentDate,
        courses: {
          connect: student.enrolledCourse?.map((id) => ({ id: id })),
        },
      },
    };

    return StudentRepository.updateStudent(updateClause);
  }

  static async deleteStudent(id: string) {
    const deleteClause: StudentDeleteArgs = {
      where: {
        id: id,
      },
    };

    return StudentRepository.deleteStudent(deleteClause);
  }
  static async enrollStudent(id: string, courseId: string) {
    const updateClause: StudentUpdateArgs = {
      where: {
        id: id,
      },
      data: {
        courses: {
          connect: {
            id: courseId,
          },
        },
      },
    };

    return StudentRepository.updateStudent(updateClause);
  }

  static async derollStudent(id: string, courseId: string) {
    const updateClause: StudentUpdateArgs = {
      where: {
        id: id,
      },
      data: {
        courses: {
          disconnect: {
            id: courseId,
          },
        },
      },
    };
    return StudentRepository.updateStudent(updateClause);
  }
}
