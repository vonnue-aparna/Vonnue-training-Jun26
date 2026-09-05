import type { NextFunction, Request, Response } from "express";
import {
  getall,
  getOne,
  create,
  update,
  deleteStudent,
} from "./student.services.ts";

class studnetsController {
  async allStudentController(req: Request, res: Response, next: NextFunction) {
    const data = await getall(req.body);
    data
      ? res.status(200).json({
          data: data,
        })
      : res.status(404).json({
          message: "Requested data is not available",
        });
  }

  async uniqueStudentController(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const data = await getOne(Number(req.params.id));
    data
      ? res.status(200).json({
          data: data,
        })
      : res.status(404).json({
          message: "Requested data is not available",
        });
  }

  async createStudent(req: Request, res: Response, next: NextFunction) {
    await create(req.body);
    res.status(201).json({
      message: "student created",
    });
  }

  async updateStudent(req: Request, res: Response, next: NextFunction) {
    await update(Number(req.params.id));
    res.status(200).json({
      message: "student data updated",
    });
  }

  async deleteStudents(req: Request, res: Response, next: NextFunction) {
    await deleteStudent(Number(req.params.id));
    res.status(200).json({
      message: "student data updated",
    });
  }

  async enrollStudent(req: Request, res: Response, next: NextFunction) {}

  async deleteEnrolledStudent(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {}
}

export const studentController = new studnetsController();
