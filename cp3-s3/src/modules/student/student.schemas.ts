import z from "zod";

export const pagingSchema = z.object({
  page: z.coerce.number().int().positive().default(1).optional(),
  limit: z.coerce.number().int().positive().default(100).optional(),
});
export const createStudentSchema = z.object({
  firstname: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.email(),
  dateOfBirth: z.date(),
});

export const studentIdParams = z.object({
  id: z.coerce.number().int().positive(),
});

export const listStudentQuery = pagingSchema.extend({
  search: z.string().min(1).optional(),
});

export const updateStudent = z
  .object({
    firstname: z.string().min(2).max(50).optional(),
    lastName: z.string().min(2).max(50).optional(),
    email: z.email().optional(),
    dateOfBirth: z.date().optional,
  })
  .refine((value) => Object.keys(value).length > 0, {
    error: "should have atleast one update value",
  });

export type ListStudentQuery = z.infer<typeof listStudentQuery>;
export type createStudentInput = z.infer<typeof studentIdParams>;
