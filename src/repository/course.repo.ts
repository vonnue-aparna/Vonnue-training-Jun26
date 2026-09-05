import { prisma } from "../../lib/prisma";

export async function getAllCourses() {
    try {
        const courses = await prisma.course.findMany();

        return courses;
    } catch (error) {
        console.log(error);

        return false;
    }
}

export async function getCourseCount(id: number) {
    try {
        const studentsEnrolled = await prisma.enrollments.findMany({
            where: { id: id },
        });
        if (studentsEnrolled === null) return false;

        const count = studentsEnrolled.length;

        return count;
    } catch (error) {
        console.log(error);

        return false;
    }
}

export async function createCourse(course: CourseInput) {
    try {
        const result = await prisma.course.create({ data: course });
        if (result === null) return false;

        return result;
    } catch (error) {
        console.log(error);

        return false;
    }
}
