import { prisma } from "../../lib/prisma";
import { type Request, type Response, type NextFunction } from "express";
import { Student } from "../types";
export async function getStudents(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const queries = req.query;
        if (queries !== null && queries !== undefined) {
            let page = 1;
            let pageSize = 10;
            let sortField = "id";
            let sortDirection = "asc";
            let search = "";
            const whereClause: { lastName?: Record<string, string> } = {};
            if (
                queries.page &&
                !Number.isNaN(Number(queries.page)) &&
                Number(queries.page) > 0
            )
                page = Number(queries.page);
            if (
                queries.pageSize &&
                !Number.isNaN(Number(queries.pageSize)) &&
                Number(queries.pageSize) > 0
            )
                pageSize = Number(queries.pageSize);
            if (
                queries.search &&
                typeof queries.search === "string" &&
                queries.search.trim() !== ""
            )
                search = queries.search;
            const fields = [
                "firstName",
                "lastName",
                "id",
                "email",
                "enrollmentDate",
            ];
            if (
                queries.sortField &&
                typeof queries.sortField === "string" &&
                queries.sortField in fields
            )
                sortField = queries.sortField;
            if (
                queries.sortDirection &&
                typeof queries.sortDirection === "string" &&
                queries.sortDirection.toLowerCase() === "desc"
            )
                sortDirection = queries.sortDirection.toLowerCase();
            const data = await prisma.student.findMany({
                skip: pageSize * (page - 1),
                take: pageSize,
                where: {
                    lastname: { contains: search },
                },
                orderBy: { [sortField]: sortDirection },
            });
            if (data.length != 0) {
                res.status(200).json({ data });
                return;
            }
            res.status(203).json([]);
        }
        res.status(400).json({ message: "Bad Request" });
        return;
    } catch (err) {
        res.status(400).json({ message: "Bad Request" });
    }
}
export async function getStudentsById(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        if (req.params.id && Number.isNaN(Number(req.params.id))) {
            const data = await prisma.student.findUnique({
                where: { id: Number(req.params.id) },
            });
            if (data && data !== undefined && data !== null) {
                res.status(200).json({ data });
                return;
            }
            res.status(203).json({ data: [], message: "Couldnt find student" });
            return;
        }
        res.status(400).json({ message: "Bad Request" });
        return;
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}
export async function createStudent(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        const valid = validateStudentInput(data);
        if (valid) {
            const result = await prisma.student.create({
                data,
            });
            res.status(200).json({ data });
            return;
        }
        res.status(400).json({ message: "Bad Request" });
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}
function validateStudentInput(input: Student) {
    if (
        "firstName" in input &&
        "lastName" in input &&
        "enrollmentdate" in input &&
        "dateofbirth" in input &&
        "email" in input
    )
        return true;
    return false;
}

export async function deleteStudentById(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        if (req.params.id && Number.isNaN(Number(req.params.id))) {
            const data = await prisma.student.delete({
                where: { id: Number(req.params.id) },
            });
            if (data && data !== undefined && data !== null) {
                res.status(200).json({ data });
                return;
            }
            res.status(203).json({ data: [], message: "Couldnt find student" });
            return;
        }
        res.status(400).json({ message: "Bad Request" });
        return;
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}
export async function patchStudents(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        if (req.params.id && Number.isNaN(Number(req.params.id))) {
            const data = await prisma.student.update({
                where: { id: Number(req.params.id) },
                data: req.body,
            });
            if (data && data !== undefined && data !== null) {
                res.status(200).json({ data });
                return;
            }
            res.status(203).json({ data: [], message: "Couldnt find student" });
            return;
        }
        res.status(400).json({ message: "Bad Request" });
        return;
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}
export async function enrollStudent(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const obj = req.body;
        const id = Number(req.params.id);
        if (id && Number.isNaN(id)) {
            const student = await prisma.student.findUnique({ where: { id } });
            if (student) {
                const arr = student.courses;
                arr.push(obj.courseId);
                const data = await prisma.student.update({
                    where: { id },
                    data: { courses: arr },
                });
                res.status(200).json({ data });
                return;
            }
            res.status(203).json({ message: "student not found" });
            return;
        }
        res.status(400).json({ message: "Bad Request" });
        return;
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}
export async function unenrollStudent(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const obj = req.params;
        const id = Number(req.params.id);
        if (id && req.params.courseId && Number.isNaN(id)) {
            const student = await prisma.student.findUnique({ where: { id } });
            if (student) {
                const arr = student.courses.filter((el) => el !== obj.courseId);
                const data = await prisma.student.update({
                    where: { id },
                    data: { courses: arr },
                });
                res.status(200).json({ data });
                return;
            }
            res.status(203).json({ message: "student not found" });
            return;
        }
        res.status(400).json({ message: "Bad Request" });
        return;
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}
