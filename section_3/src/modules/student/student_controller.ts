import { studentService } from "./student_service";
import type { AuthenticatedRequest } from "../../utils/jwt.ts";
import { request, type Request, type Response } from "express";
import type { CreateStudentInput } from "./student_schema";

export class StudentController {
  async create(request: Request, response: Response) {
    const student = await studentService.createStudent(
      request.body as CreateStudentInput,
    );
  }
  async findStudentById(request: Request, response: Response){
    const student = await studentService.getStudentById(request.body as studentIdParamsSchema)
  }
}


export const studentController = new StudentController();