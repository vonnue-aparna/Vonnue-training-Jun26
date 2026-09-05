import z from "zod";

export const studentUrlParamSchema = z.object({
  id: z.string(),
});

export const createStudentSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.email(),
  dateOfBirth: z.coerce.date(),
  enrollmentDate: z.coerce.date().default(new Date(Date.now())),
  enrolledCourse: z.array(z.string()).optional(),
});

export const editStudentSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  email: z.email().optional(),
  dateOfBirth: z.coerce.date().optional(),
  enrollmentDate: z.coerce.date().optional(),
  enrolledCourse: z.array(z.string()).optional(),
});

export const enrollStudentBody = z.object({
  courseId: z.string(),
});

export const derollStudentUrlParams = z.object({
  id: z.string(),
  courseId: z.string(),
});
