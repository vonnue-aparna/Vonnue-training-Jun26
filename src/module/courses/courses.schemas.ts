import z from "zod";

export const createCourseSchema = z.object({
  title: z.string(),
  code: z.string(),
  capacity: z.int().min(1),
});
