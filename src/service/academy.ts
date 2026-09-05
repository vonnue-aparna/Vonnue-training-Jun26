import {
    CreateCourseSchema,
	RegisterStudentSchema,
	RetrievalQuerySchema,
	type CreateCourse,
	type RegisterStudent,
	type RetrievalQuery,
} from "../protocol";
import {repository} from "../repository/prisma";

// STUDENT

export async function getAllStudents(query: RetrievalQuery) {
	RetrievalQuerySchema.strict().parse(query);

	return await repository.getStudents(query);
}

export async function registerStudent(newStudent: RegisterStudent) {
	RegisterStudentSchema.strict().parse(newStudent);
    // console.log("GGGG", repository)
	return await repository.registerStudent(newStudent);
}





// COURSE

export async function createCourse(newCourse: CreateCourse) {
    CreateCourseSchema.strict().parse(newCourse)
    return await repository.createCourse(newCourse)
}