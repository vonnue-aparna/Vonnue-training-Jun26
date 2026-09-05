import { Request, response, Response } from "express";
import { StudentService } from "./student.service";
import { StudentCreateSchema } from "./student.schema";

const studentService = new StudentService();

export class StudentController {
    async getStudents(req: Request, res: Response) {
        const students = await studentService.get();
        res.status(200).json({ data: students });
    }
    async getStudent(req: Request, res: Response) {
        console.log(req.body);
        const id = req.params.id.toString();
        const student = await studentService.getWithId(id);
        res.status(200).json({ data: student });
    }
    async createStudent(req: Request, res: Response) {
        const input = StudentCreateSchema.parse(req.body);
        const student = await studentService.createStudent(input);
        res.status(201).json({ data: student });
    }
    async deleteStudent(req: Request, res: Response) {
        const id = req.params.id.toString();
        const student = await studentService.deleteStudent(id);
        res.status(200).json({ data: student });
    }
    async enroll(req: Request, res: Response) {
        const id = req.params.id.toString();
        const { course_id } = req.body;
        const response = await studentService.enroll(id, course_id);
        res.status(201).json({ data: response });
    }
    async unenroll(req: Request, res: Response) {
        const id = req.params.id.toString();
        const courseId = req.body.courseId;
        const response = await studentService.unenroll(id, courseId);
        res.status(200).json({ data: response });
    }
}
export const studentController = new StudentController();
