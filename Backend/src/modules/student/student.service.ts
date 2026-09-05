import { studentSchema, updateStudentSchema } from "./student.schema";
import { StudentType } from "../../types/types";
import { ValidationError } from "../../utils/errors";
import { prisma } from "../../lib/prisma";
import {
  studentUncheckedCreateInput,
  studentUncheckedUpdateInput,
} from "../../../generated/prisma/models";

function validateDob(dob: string) {
  const formatted = new Date(dob);
  if (isNaN(formatted.getDate())) return false;
  const today = new Date();
  if (today.getMilliseconds() - formatted.getMilliseconds() < 0) return false;
  return formatted;
}

export class StudentService {
  async createStudent(data: StudentType) {
    const dob = validateDob(data.dateOfBirth);
    if (!dob) throw new ValidationError("Invalid date format");
    const res = studentSchema.safeParse({ ...data, dateOfBirth: dob });
    console.log(res);
    if (!res.data) throw new ValidationError("Invalid data");
    const student = await prisma.student.create({
      data: res.data as studentUncheckedCreateInput,
    });
    return {
      data: student,
    };
  }
  async getAllStudent() {
    const students = await prisma.student.findMany();
    return {
      data: students,
    };
  }
  async getStudentById(id: number) {
    const student = await prisma.student.findUnique({
      where: { id },
    });
    if (!student)
      throw new ValidationError("student doesnt exists for the given id");
    return {
      data: student,
    };
  }
  async deleteStudent(id: number) {
    const student = await prisma.student.delete({
      where: { id },
    });
    if (!student)
      throw new ValidationError("Student with this id does not exists");
    return {
      data: student,
    };
  }
  async updateStudent(id: number, data: Partial<StudentType>) {
    const res = updateStudentSchema.safeParse(data);
    if (!res.success) throw new ValidationError("Invalid data format");
    const student = await prisma.student.update({
      where: { id },
      data: res.data as studentUncheckedUpdateInput,
    });
    return {
      data: student,
    };
  }
}
