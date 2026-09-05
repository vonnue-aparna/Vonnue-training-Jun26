import type { AuthUser } from "../../types/auth.ts";
import { StudentRepository } from "./student.repository.ts";
import type { CreateStudentInput } from "./student.schema.ts";

const repository = new StudentRepository();

export class StudentService {
  async createStudent(currentUser: AuthUser, input: CreateStudentInput) {
    return repository.create({
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      date_of_birth: input.date_of_birth,
      enrollment_Date: null,
    });
  }
}
