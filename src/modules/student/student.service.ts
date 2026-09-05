import { StudentRepo } from "./student.repo";
import { StudentCreateQuery } from "./student.schema";

const studentRepo = new StudentRepo();
export class StudentService {
    async get() {
        return await studentRepo.get();
    }
    async getWithId(id: string) {
        return await studentRepo.getWithId(id);
    }
    async createStudent(input: StudentCreateQuery) {
        return await studentRepo.create(input);
    }
    async deleteStudent(id: string) {
        return await studentRepo.delete(id);
    }
    async enroll(id: string, course_id: string) {
        return await studentRepo.enroll(id, course_id);
    }
    async unenroll(id: string, course_id: string) {
        return await studentRepo.unenroll(id, course_id);
    }
}
