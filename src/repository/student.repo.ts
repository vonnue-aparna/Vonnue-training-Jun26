import { prisma } from "../../lib/prisma";

export async function getStudent(id: number) {
    try {
        const student = await prisma.student.findUnique({
            include: { courses: true, Enrollments: true },
            where: { id: id },
        });
        if (student === null) return false;

        return student;
    } catch (error) {
        console.log(error);
        return false;
    }
}

export async function getAllStudents(page: number, pageSize: number) {
    try {
        const skip = pageSize * (page - 1);

        const students = await prisma.student.findMany({
            take: pageSize,
            skip: skip,
        });

        if (students === null) return false;

        return students;
    } catch (error) {
        console.log(error);

        return false;
    }
}

export async function createStudent(student: StudentInput) {
    try {
        const result = await prisma.student.create({ data: student });

        return result;
    } catch (error) {
        console.log(error);

        return false;
    }
}

export async function updateStudent(id: number, student: StudentUpdateInput) {
    try {
        const result = await prisma.student.update({
            data: student,
            where: { id: id },
        });

        if (result === null) return false;

        return result;
    } catch (error) {
        console.log(error);

        return false;
    }
}

export async function deleteStudent(id: number) {
    try {
        const result = await prisma.student.delete({ where: { id: id } });

        return result;
    } catch (error) {
        console.log(error);

        return false;
    }
}

export async function enroll(studentId: number, courseId: number) {
    try {
        const result = await prisma.enrollments.create({
            data: { studentid: studentId, courseid: courseId },
        });

        return result;
    } catch (error) {
        console.log(error);

        return false;
    }
}

export async function unroll(id: number) {
    try {
        const result = await prisma.enrollments.delete({
            where: { id: id },
        });

        return result;
    } catch (error) {
        console.log(error);

        return false;
    }
}

export async function getEnrollmentId(studentId: number, courseId: number) {
    try {
        const id = await prisma.enrollments.findFirst({
            select: {
                id: true,
            },
            where: {
                studentid: studentId,
                courseid: courseId,
            },
        });

        if (id === null) return false;

        return id.id;
    } catch (error) {
        console.log(error);

        return false;
    }
}
