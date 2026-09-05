import { prisma } from "../../lib/prisma";
import {
	RegisterStudentSchema,
	type CreateCourse,
	type RegisterStudent,
	type RetrievalQuery,
} from "../protocol";
import { randomUUID } from "node:crypto";

export class PrismaRepository {
    // student
	async getStudents(query: RetrievalQuery) {
		const obj = {};
		if (query.pageSize && query.skipPages) {
			Object.defineProperty(obj, "page", {
				value: query.pageSize,
				writable: true,
				enumerable: true,
			});
			Object.defineProperty(obj, "skip", {
				value: (query.pageSize - 1) * query.skipPages,
				writable: true,
				enumerable: true,
			});
		}
		if (query.search) {
			Object.defineProperty(obj, "title", {
				writable: true,
				enumerable: true,
				value: {
					contain: query.search,
					mode: "insensitive",
				},
			});
		}

		return await prisma.student.findMany({
			where: obj,
		});
	}

	async registerStudent(newStudent: RegisterStudent) {
		return await prisma.student.create({
			data: { ...newStudent, ...{ id: randomUUID() } },
		});
	}

    async enrollStudent(studentId: string, courseId: string) {
        return await prisma.enrollment.create({
			data: {
				studentId,
				courseId
			}
		})
    }

	

    // course

    async createCourse(newCourse: CreateCourse) {
        return await prisma.course.create({
            data: {...newCourse, ...{id: randomUUID()}}
        })
    }
}

export const repository = new PrismaRepository()