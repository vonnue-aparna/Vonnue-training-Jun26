import { error } from "node:console";
import * as repo from "../repository/student.repo";

export async function getStudents(page: number, pageSize: number) {
    const result = await repo.getAllStudents(page, pageSize);
    if (result === false)
        return {
            error: true,
        };

    return {
        error: false,
        result,
    };
}

export async function getStudent(id: number) {
    const result = await repo.getStudent(id);
    if (result === false)
        return {
            error: true,
        };

    return {
        error: false,
        result,
    };
}

export async function createStudent(student: StudentInput) {
    const result = await repo.createStudent(student);
    if (result === false)
        return {
            error: true,
        };

    return {
        error: false,
        result: "success",
    };
}

export async function updateStudent(id: number, student: StudentUpdateInput) {
    const result = await repo.updateStudent(id, student);
    if (result === false)
        return {
            error: true,
        };

    return {
        error: false,
        result,
    };
}

export async function deleteStudent(id: number) {
    const result = await repo.deleteStudent(id);
    if (result === false)
        return {
            error: true,
        };

    return {
        error: false,
        result,
    };
}

export async function enrollCourse(studentId: number, courseId: number) {
    const result = await repo.enroll(studentId, courseId);
    if (result === false)
        return {
            error: true,
        };

    return {
        error: false,
        result,
    };
}

export async function unenrollCourse(studentId: number, courseId: number) {
    const id = await repo.getEnrollmentId(studentId, courseId);

    if (id === false)
        return {
            error: true,
        };

    const result = await repo.unroll(id);

    if (result === false)
        return {
            error: true,
        };

    return {
        error: false,
        result,
    };
}
