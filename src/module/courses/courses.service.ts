import z from "zod";
import { CourseCreateArgs, CourseFindManyArgs } from "../../db/prisma/models";
import { CourseRepository } from "./courses.repository";
import { createCourseSchema } from "./courses.schemas";

export class CourseService {
  static async getCourse() {
    const findClause: CourseFindManyArgs = {
      select: {
        id: true,
        title: true,
        code: true,
        capacity: true,
        students: {
          select: {
            _count: true,
          },
        },
      },
    };
    const data = await CourseRepository.findCourses(findClause);

    return data.map((each) => {
      let enrolled = 0;
      if (each.students?._count) {
        enrolled = each.students?._count?.courses;
      }
      const remainingSeats = each.capacity - enrolled;
      return { ...each, remainingSeats };
    });
  }
  static async createCourse(body: z.infer<typeof createCourseSchema>) {
    const createClause: CourseCreateArgs = {
      data: body,
      select: {
        id: true,
        title: true,
        capacity: true,
        code: true,
      },
    };

    return CourseRepository.createCourse(createClause);
  }
}
