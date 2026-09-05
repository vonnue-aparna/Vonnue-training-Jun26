import type { CreateCourse, RegisterStudent } from "../scheme.protocol";
import { createCourse, registerStudent } from "./academy";

jest.mock("../repository/prisma", () => {
	return {
		repository: {
			registerStudent: jest.fn(),
			createCourse: jest.fn(),
		},
	};
});
import { repository } from "../repository/prisma";
const mockedRepository = jest.mocked(repository);

beforeEach(() => {
	jest.resetAllMocks();
});

describe("Student", () => {
	test("valid data", () => {
		const student: RegisterStudent = {
			firstName: "Akshay",
			lastName: "Adaf",
			email: "a@a.com",
			dateOfBirth: "2026-Aug-2",
		};
		registerStudent(student);
		expect(mockedRepository.registerStudent).toHaveBeenCalled()
	});
});

describe("Course", ()=>{
	test("creation", ()=>{
		const course: CreateCourse = {
			title: "Python",
			code: "PY",
			capacity: 5
		}

		createCourse(course)
		expect(mockedRepository.createCourse).toHaveBeenCalled()
	})
})