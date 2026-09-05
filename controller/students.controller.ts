import type { Request, Response } from "express";

import {
  createStudentService,
  getStudentsService,
  getStudentByIdService,
  updateStudentService,
  deleteStudentService,
  enrollCourseService,
  unenrollCourseService,
} from "../services/students.services";

export async function createStudentController(req: Request, res: Response) {
  const { firstName, lastName, email, dateOfBirth, enrollmentDate } = req.body;

  try {
    const st = createStudentService(
      firstName,
      lastName,
      email,
      dateOfBirth,
      enrollmentDate,
    );

    res.status(201).json(st);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });

    res.status(400).json({
      error: "Validation failed",
      statusCode: 400,
    });
  }
}

export async function getStudentsController(req: Request, res: Response) {
  try {
    const students = await getStudentsService();

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch Students",
    });
  }
}

export async function getStudentByIdController(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        message: "Invalid Student ID",
      });
      return;
    }

    const student = await getStudentByIdService(id);

    res.status(200).json(student);
  } catch (error) {
    res.status(404).json({
      message: (error as Error).message,
    });
  }
}

export async function updateStudentController(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        message: "Invalid Student ID",
      });
      return;
    }

    const { firstName, lastName, email } = req.body;

    const student = await updateStudentService(id, firstName);

    res.status(200).json(student);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
}

export async function deleteStudentController(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        message: "Invalid Student ID",
      });
      return;
    }

    const student = await deleteStudentService(id);

    res.status(200).json({
      message: "Student deleted successfully",
      student,
    });
  } catch (error) {
    res.status(404).json({
      message: (error as Error).message,
    });
  }
}

export async function enrollCourseController(req: Request, res: Response) {
  const { courseId, title, code, capacity } = req.body;
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        message: "Invalid Student ID",
      });
      return;
    }

    const st = enrollCourseService(courseId, title, code, capacity);

    res.status(201).json(st);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });

    res.status(400).json({
      error: "Validation failed",
      statusCode: 400,
    });
  }
}

export async function unenrollCourseController(req: Request, res: Response) {
  try {
    const id = Number(req.params[0].id);

    if (isNaN(id)) {
      res.status(400).json({
        message: "Invalid Student ID",
      });
      return;
    }

    const courseId = Number(req.params[1].id);

    if (isNaN(courseId)) {
      res.status(400).json({
        message: "Invalid Course ID",
      });
      return;
    }

    const student = await unenrollCourseService(id, courseId);

    res.status(200).json({
      message: "Student deleted successfully",
      student,
    });
  } catch (error) {
    res.status(404).json({
      message: (error as Error).message,
    });
  }
}
