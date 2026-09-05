import {
	CreateCourseSchema,
	RegisterStudentSchema,
	RetrievalQuerySchema,
	type CreateCourse,
	type RegisterStudent,
	type RetrievalQuery,
} from "../scheme.protocol";
import { repository } from "../repository/prisma";
import { BadRequestError, CourseFullError } from "../errors.protocol";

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

export async function enrollStudent(studentId: string, courseId: string) {
	if(!studentId || !courseId) {
		throw new BadRequestError("no studentid or courseid found")
	}
	let course = await repository.getCourse(courseId);
	let enrolledCount =
		await repository.getCountOfEnrolledStudentsInThisCourse(courseId);

	if (enrolledCount < course.capacity) {
		await repository.enrollStudent(studentId, courseId);
	}
	throw new CourseFullError(`No seats left in course ${course.title}`);
}

export async function getStudent(studentId: string) {
	let student = await repository.getStudent(studentId);
	let courses = await repository.getStudentEnrolledCourses(studentId)

	return {...student, courses}
}

// COURSE

export async function createCourse(newCourse: CreateCourse) {
	CreateCourseSchema.strict().parse(newCourse);
	return await repository.createCourse(newCourse);
}
