import { studentWhereInput } from "../../../generated/prisma/models";
import { prisma } from "../../../lib/prisma";
import { CourseRepo } from "../courses/course.repo";
import { StudentCreateQuery, StudentPatchQuery } from "./student.schema";

const courseRepo = new CourseRepo();
export class StudentRepo {
    async get() {
        return prisma.student.findMany();
    }
    async getWithId(id: string) {
        return prisma.student.findUniqueOrThrow({
            where: {
                id,
            },
        });
    }
    async create(input: StudentCreateQuery) {
        return prisma.student.create({
            data: {
                first_name: input.first_name,
                last_name: input.last_name,
                email: input.email,
                dob: input.dob.toString(),
            },
        });
    }
    async update(input: StudentPatchQuery, id: string) {
        const student = await this.getWithId(id);

        return prisma.student.update({
            where: { id },
            data: {
                dob: input.dob ? input.dob : student.dob,
                email: input.email ? input.email : student.email,
                first_name: input.first_name
                    ? input.first_name
                    : student.first_name,
                last_name: input.last_name
                    ? input.last_name
                    : student.last_name,
            },
        });
    }
    async delete(id: string) {
        const student = await this.getWithId(id);

        return prisma.student.delete({
            where: { id },
        });
    }
    async enroll(id: string, course_id: string) {
        const student = await this.getWithId(id);
        const course = await courseRepo.getWithId(course_id);

        return prisma.enrolled.create({
            data: {
                id: crypto.randomUUID(),
                student_id: id,
                course_id: id,
            },
        });
    }
    async unenroll(id: string, course_id: string) {
        const student = await this.getWithId(id);
        const course = await courseRepo.getWithId(course_id);
        if (!student || !course) throw new Error("student or course not found");
        return prisma.enrolled.delete({
            where: {
                student_id_course_id: {
                    student_id: id,
                    course_id: course_id,
                },
            },
        });
    }
}
