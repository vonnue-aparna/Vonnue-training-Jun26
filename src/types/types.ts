interface StudentInput {
    firstName: string;
    lastName: string;
    email: string;
    dateOfBirth: Date;
    enrollmentDate: Date;
}

interface StudentUpdateInput {
    firstName?: string;
    lastName?: string;
    email?: string;
    dateOfBirth?: Date;
    enrollmentDate?: Date;
}
interface CourseInput {
    title: string;
    code: string;
    capacity: number;
}

interface UserInput {
    email: string;
    passwordHash: string;
}

interface AuthenticatedUser {
    email: string;
}
