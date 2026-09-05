export interface Student {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    enrollmentDate: Date;
}
export interface AuthenticatedUser {
    email: string;
    password: string;
}
