import z, { email } from "zod";

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(50).default(10),
});

export const createStudentSchema = z.object({
  firstName: z.string().trim().min(2).max(50),
  lastName: z.string().trim().min(2).max(50),
  email: z.email(),
  date_of_birth: z
    .date()
    .max(new Date(), { message: "Date must be in the past" }),
});

export const studentIdParamSchema = z.object({
  id: z.string().min(1),
});
export const listStudentSchema = paginationQuerySchema.extend({
  sortField: z.string().optional(),
  sortDirection: z.string().optional(),
  search: z.string().optional(),
});
export const updateStudentSchema = z
  .object({
    firstName: z.string().trim().min(2).max(50).optional(),
    lastName: z.string().trim().min(2).max(50).optional(),
    email: z.email().optional(),
    date_of_birth: z
      .date()
      .max(new Date(), { message: "Date must be in the past" })
      .optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided",
  });

export type CreateStudentInput = z.infer<typeof createStudentSchema>;
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;
export type ListStudentsInput = z.infer<typeof listStudentSchema>;
