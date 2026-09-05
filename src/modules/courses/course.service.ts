import { CourseRepo } from "./course.repo";
import { CourseCreateQuery } from "./course.schema";

const courseRepo = new CourseRepo();

export class CourseService {
    async get() {
        return await courseRepo.get();
    }
    async getWithId(id: string) {
        return await courseRepo.getWithId(id);
    }
    async create(input: CourseCreateQuery) {
        return await courseRepo.create(input);
    }
}
