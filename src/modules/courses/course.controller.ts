import { Request, Response } from "express";
import { CourseService } from "./course.service";
import { CourseCreateSchema } from "./course.schema";

const courseService = new CourseService();

export class CourseController {
    async getCourses(req: Request, res: Response) {
        const courses = courseService.get();
        return res.status(200).json({ data: courses });
    }
    async getCourseWithId(req: Request, res: Response) {
        const id = req.params.id.toString();
        const course = courseService.getWithId(id);
        return res.status(200).json({ data: course });
    }
    async createCourse(req: Request, res: Response) {
        const input = CourseCreateSchema.parse(req.body);
        const course = courseService.create(input);
        return res.status(201).json({ data: course });
    }
}

export const courseController = new CourseController();
