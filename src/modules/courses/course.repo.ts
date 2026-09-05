import { prisma } from "../../../lib/prisma";
import { CourseCreateQuery } from "./course.schema";

export class CourseRepo {
    async get() {
        return prisma.course.findMany();
    }
    async getWithId(id: string) {
        return prisma.course.findUnique({
            where: { id },
        });
    }
    async create(input: CourseCreateQuery) {
        return prisma.course.create({
            data: input,
        });
    }
}
