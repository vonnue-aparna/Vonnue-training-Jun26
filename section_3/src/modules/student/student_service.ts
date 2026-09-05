import { id } from "zod/locales";
import { StudentRepository } from "./student_repository";
import { studentIdParamsSchema, type CreateStudentInput } from "./student_schema";
import { NotFoundError } from "../../utils/error";
import { string } from "zod";

const repository = new StudentRepository();

export class StudentService {
  async createStudent(input: CreateStudentInput) {
    return repository.create({
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      dateOfBirth: new Date(input.dateOfBirth),
      enrollmentDate: new Date(input.enrollmentDate),
    });
  }
  async getStudentById(){
     const student = await repository.findById(id: string); 
     if(student === null){
        throw new NotFoundError("STUDENT_NOT_FOUND", "Student not Found");
     }
  }
}

export const studentService = new StudentService();
