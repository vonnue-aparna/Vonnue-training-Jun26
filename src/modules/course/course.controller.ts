import type { NextFunction, Request, Response } from "express";
import { create, list } from "./course.services.ts";

class coursesController {
  async createCourse(req: Request, res: Response, next: NextFunction) {
    await create(req.body);
    res.status(201).json({
      message: "course created",
    });
  }

  async getCourse(req: Request, res: Response, next: NextFunction) {
    const data = await list(Number(req.params.id));
    res.status(200).json({
      data: data,
    });
  }
}

export const courseController = new coursesController();
