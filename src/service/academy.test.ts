import type { RegisterStudent } from "../protocol"
import { registerStudent } from "./academy"

jest.mock('../repository/prisma', ()=>{
    return {
        registerStudent: jest.fn()
    }
})
import { repository } from "../repository/prisma"
const mockedRepository = jest.mocked(repository)

beforeEach(()=>{
    jest.resetAllMocks()
})

describe("Student Registration", ()=>{
    test("valid data", ()=>{
        const student: RegisterStudent = {
            firstName: "Akshay",
            lastName: "Adaf",
            email: "a@a.com",
            dateOfBirth: "2026-Aug-2"
        }
        registerStudent(student)
        // expect(mockedRepository.registerStudent).toHaveBeenCalled()
    })
})