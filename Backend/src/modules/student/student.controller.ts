import type { Request, Response } from "express";
import { StudentService } from "./student.service";
const studentService = new StudentService();
class StudentController {
  async getAllStudents(req: Request, res: Response) {
    const data = await studentService.getAllStudent();
    res.status(200).json({ success: true, payload: data });
  }
  async getStudentById(req: Request, res: Response) {
    const id = req.params.id as string;
    const data = await studentService.getStudentById(parseInt(id));
    res.status(200).json({ success: true, payload: data });
  }
  async updateStudent(req: Request, res: Response) {
    const id = req.params.id as string;
    const updateData = req.body;
    const data = await studentService.updateStudent(parseInt(id), updateData);
    res.status(201).json({ success: true, payload: data });
  }
  async deleteStudnet(req: Request, res: Response) {
    const id = req.params.id as string;
    const data = await studentService.deleteStudent(parseInt(id));
    res.status(200).json({ success: true, payload: data });
  }
  async createStudent(req: Request, res: Response) {
    const studentdata = req.body;
    const data = await studentService.createStudent(studentdata);
    res.status(201).json({ success: true, payload: data });
  }
}

export const studentController=new StudentController();
