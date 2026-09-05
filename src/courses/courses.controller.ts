import { title } from "node:process";
import { prisma } from "../../lib/prisma";
import { type Request, type Response, type NextFunction } from "express";
export async function getCourses(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = await prisma.course.findMany({
            where: { capacity: { gt: 0 } },
        });
        if (data.length != 0) {
            res.status(200).json({ data });
            return;
        }
        res.status(203).json([]);
    } catch (err) {
        res.status(400).json({ message: "Bad Request" });
    }
}
export async function createCourse(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        const valid = validateCourseInput(data);
        if (valid) {
            const result = await prisma.course.create({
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
function validateCourseInput(input: {}) {
    if (
        "title" in input &&
        "code" in input &&
        "capacity" in input &&
        typeof input.title == "string" &&
        title.length < 100 &&
        typeof input.code === "string"
    )
        return true;
    return false;
}
