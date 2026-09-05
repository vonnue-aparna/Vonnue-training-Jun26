import { prisma } from "../../lib/prisma";
import type { RetrievalQuery } from "../protocol";

export async function getStudents(query: RetrievalQuery) {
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
            enumerable: true
		});
	}
	if (query.search) {
        Object.defineProperty(obj, "title", {
            writable: true,
            enumerable: true,
            value: {
                contain: query.search,
                mode: 'insensitive'
            }
        })
    }

    return await prisma.student.findMany({
        where: obj
    })
}
