import { CourseCreateArgs, CourseFindManyArgs } from "../../db/prisma/models";
import { prisma } from "../../lib/prisma";

export class CourseRepository {
  static async findCourses(findClause: CourseFindManyArgs) {
    return prisma.course.findMany(findClause);
  }
  static async createCourse(createClause: CourseCreateArgs) {
    return prisma.course.create(createClause);
  }
}
