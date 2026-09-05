import type { CreateCourse, RegisterStudent } from "../scheme.protocol";
import { createCourse, enrollStudent, registerStudent } from "./academy";

jest.mock("../repository/prisma", () => {
	return {
		repository: {
			registerStudent: jest.fn(),
			createCourse: jest.fn(),
			getStudents: jest.fn(),
			enrollStudent: jest.fn(),
			getStudent: jest.fn(),
			getStudentEnrolledCourses: jest.fn(),
			getEnrollmentsByThisStudent: jest.fn(),
			getCourse: jest.fn(),
			getCountOfEnrolledStudentsInThisCourse: jest.fn(),
		},
	};
});
import { repository } from "../repository/prisma";
import type { Course } from "../../generated-zod";
import { CourseFullError } from "../errors.protocol";
const mockedRepository = jest.mocked(repository);

beforeEach(() => {
	jest.resetAllMocks();
});

describe("Student", () => {
	describe("Regsiter", () => {
		test("valid data", async () => {
			const student: RegisterStudent = {
				firstName: "Akshay",
				lastName: "Adaf",
				email: "a@a.com",
				dateOfBirth: "2026-Aug-2",
			};
			await registerStudent(student);
			expect(mockedRepository.registerStudent).toHaveBeenCalled();
		});
		test("invalid data", () => {
			const student: RegisterStudent = {
				firstName: "Akshay",
				lastName: "A",
				email: "a@a.com",
				dateOfBirth: "2026-Aug-2",
			};
			expect(async()=>await registerStudent(student)).rejects.toThrow()
		});
	});
});

describe("Course", () => {
	test("creation", () => {
		const course: CreateCourse = {
			title: "Python",
			code: "PY",
			capacity: 5,
		};

		createCourse(course);
		expect(mockedRepository.createCourse).toHaveBeenCalled();
	});
});

describe("Enrollment", ()=>{
	test("student enroll - course full", async ()=>{
		const studentId = "some-id"
		const courseId = "some-course-id"

		mockedRepository.getCountOfEnrolledStudentsInThisCourse.mockResolvedValue(1000)
		mockedRepository.getCourse.mockResolvedValue({
			capacity: 2
		} as Course)

		expect(async()=>await enrollStudent(studentId, courseId)).rejects.toThrow(CourseFullError)
	})
})