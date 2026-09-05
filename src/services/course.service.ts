import { error } from "node:console";
import * as repo from "../repository/course.repo";

export async function getCourse() {
    //return only course with remaining seats
    const courses = await repo.getAllCourses();
    if (courses === false)
        return {
            error: true,
        };

    const result = courses.filter(async (course) => {
        const count = await repo.getCourseCount(course.id);
        if (count !== false) {
            if (count < course.capacity) return course;
        }
    });

    return { error: false, result };
}

export async function createCourse(course: CourseInput) {
    const result = await repo.createCourse(course);

    if (result === false)
        return {
            error: true,
        };

    return { error: false, result };
}
