import {
	RegisterStudentSchema,
	RetrievalQuerySchema,
	type RegisterStudent,
	type RetrievalQuery,
} from "../protocol";
import {repository} from "../repository/prisma";

export async function getAllStudents(query: RetrievalQuery) {
	RetrievalQuerySchema.strict().parse(query);

	return await repository.getStudents(query);
}

export async function registerStudent(newStudent: RegisterStudent) {
	RegisterStudentSchema.strict().parse(newStudent);

	return await repository.registerStudent(newStudent);
}
