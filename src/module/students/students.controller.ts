import { Request, Response } from "express";
import {
  createStudentSchema,
  derollStudentUrlParams,
  editStudentSchema,
  enrollStudentBody,
  studentUrlParamSchema,
} from "./students.schema";
import { StudentService } from "./students.service";

export class StudentController {
  static async list(req: Request, res: Response) {
    const data = await StudentService.listStudent();
    res.json({ payload: data });
  }
  static async view(req: Request, res: Response) {
    const result = studentUrlParamSchema.safeParse(req.params);
    if (!result.success) {
      throw new Error();
    }
    const { id } = result.data;
    const data = await StudentService.getStudent(id);
    res.json({ payload: data });
  }
  static async create(req: Request, res: Response) {
    const result = createStudentSchema.safeParse(req.body);
    if (!result.success) {
      res.json(result.error);
      return;
    }
    const body = result.data;
    const data = await StudentService.createStudent(body);
    res.json({ payload: data });
  }
  static async update(req: Request, res: Response) {
    const urlResult = studentUrlParamSchema.safeParse(req.params);
    if (!urlResult.success) {
      throw new Error();
    }

    const { id } = urlResult.data;
    const bodyResult = editStudentSchema.safeParse(req.body);
    if (!bodyResult.success) {
      throw new Error();
    }
    const body = bodyResult.data;
    const data = await StudentService.updateStudent(body, id);
    res.json({ payload: data });
  }
  static async delete(req: Request, res: Response) {
    const urlResult = studentUrlParamSchema.safeParse(req.params);
    if (!urlResult.success) {
      throw new Error();
    }

    const { id } = urlResult.data;
    const data = StudentService.deleteStudent(id);
    res.json({ payload: data });
  }
  static async enroll(req: Request, res: Response) {
    const urlResult = studentUrlParamSchema.safeParse(req.params);
    if (!urlResult.success) {
      throw new Error();
    }

    const { id } = urlResult.data;

    const bodyResult = enrollStudentBody.safeParse(req.body);
    if (!bodyResult.success) {
      throw new Error();
    }
    const { courseId } = bodyResult.data;

    const data = await StudentService.enrollStudent(id, courseId);

    res.json({
      payload: data,
    });
  }
  static async deroll(req: Request, res: Response) {
    const urlResult = derollStudentUrlParams.safeParse(req.params);

    if (!urlResult.success) {
      throw new Error();
    }

    const { id, courseId } = urlResult.data;

    const data = await StudentService.derollStudent(id, courseId);
    res.json({
      payload: data,
    });
  }
}
