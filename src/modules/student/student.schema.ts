import z, { optional, string } from "zod";

export const StudentCreateSchema = z.object({
    first_name: z.string().trim().min(2).max(50),
    last_name: z.string().trim().min(2).max(50),
    email: z.email(),
    dob: z.string(),
});

export const StudentPatchSchema = z.object({
    first_name: z.string().trim().min(2).max(50).optional(),
    last_name: z.string().trim().min(2).max(50).optional(),
    email: z.email().optional(),
    dob: z.string().optional(),
});

export type StudentCreateQuery = z.infer<typeof StudentCreateSchema>;
export type StudentPatchQuery = z.infer<typeof StudentPatchSchema>;
