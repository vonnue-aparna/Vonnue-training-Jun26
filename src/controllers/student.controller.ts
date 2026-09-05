import { NextFunction, Request, Response } from "express";
import * as service from "../services/student.service";

export async function getAllHandler(req: Request, res: Response) {
    let page;
    if (req.query.page === undefined) page = 1;
    else page = Number(req.query.page);

    let pageSize;
    if (req.query.pageSize === undefined) pageSize = 10;
    else pageSize = Number(req.query.pageSize);

    if (pageSize > 50) pageSize = 50;

    const result = await service.getStudents(page, pageSize);

    if (result.error) return res.status(404).send("Not found");

    res.status(200).json(result.result);
}

export async function getSingleHandler(req: Request, res: Response) {
    const id = Number(req.params.id);
    console.log("id", id);

    const result = await service.getStudent(id);
    if (result.error) return res.status(404).send("Not found");

    res.status(200).json(result.result);
}

export async function createHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const student = req.body;

    student.enrollmentDate = new Date(student.enrollmentDate);
    student.dateOfBirth = new Date(student.dateOfBirth);

    const result = await service.createStudent(student);

    if (result.error) return next("error in creating student");

    res.status(200).json(result.result);
}

export async function updateHandler(req: Request, res: Response) {
    const student = req.body;
    const id = Number(req.params.id);

    const result = await service.updateStudent(id, student);

    if (result.error) return res.status(404).send("Not found");

    res.status(200).json(result.result);
}

export async function deleteHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const id = Number(req.params.id);

    const result = await service.deleteStudent(id);
    if (result.error) return next("error in creating student");

    res.status(200).json(result.result);
}

export async function unenrollHandler(
    req: Request,
    res: Response,
    NextFunction: NextFunction
) {
    const studentId = Number(req.params.id);
    const courseId = Number(req.params.courseId);

    const result = await service.unenrollCourse(studentId, courseId);
    if (result.error) return res.status(404).send("Not found");

    res.status(200).json(result.result);
}

export async function enrollHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const id = Number(req.params.id);
    const courseId = Number(req.body.courseId);

    const result = await service.enrollCourse(id, courseId);
    if (result.error) next("Error in enrolling");

    return res.status(200).json(result.result);
}
