import * as z from "zod";

export const createStudentSchema = z.object({
  firstName: z.string().trim().min(2).max(50),
  lastName: z.string().trim().min(2).max(50),
  email: z.email(),
  dateOfBirth: z.date(),
  enrollmentDate: z.date()
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(25),
});

export const studentIdParamsSchema = z.object({
  id: z.string().min(1),
});

export type CreateStudentInput = z.infer<typeof createStudentSchema>;
