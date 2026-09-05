import z from "zod";

export const CourseCreateSchema = z.object({
    title: z.string().min(3).max(100),
    code: z.int().min(1),
    capacity: z.int().positive(),
});

export type CourseCreateQuery = z.infer<typeof CourseCreateSchema>;
