import { NextFunction, Request, Response } from "express";
import * as service from "../services/course.service";

export async function listHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const result = await service.getCourse();
    if (result.error) return next("error in listing");

    res.status(200).json(result.result);
}

export async function createHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const course = req.body;

    const result = await service.createCourse(course);

    if (result.error) return next("error in creating course");

    res.status(200).json(result.result);
}
