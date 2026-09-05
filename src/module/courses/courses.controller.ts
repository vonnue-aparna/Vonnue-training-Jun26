import { Request, Response } from "express";
import { CourseService } from "./courses.service";
import { createCourseSchema } from "./courses.schemas";

export class CourseController {
  static async list(req: Request, res: Response) {
    const data = await CourseService.getCourse();
    res.json({
      payload: data,
    });
  }

  static async create(req: Request, res: Response) {
    const result = createCourseSchema.safeParse(req.body);

    if (!result.success) {
      res.json(result.error);
      return;
    }

    const data = await CourseService.createCourse(result.data);
    res.json({
      payload: data,
    });
  }
}
