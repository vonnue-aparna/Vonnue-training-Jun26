import z from "zod";

export const courseStruct = z.object({
  title: z.string().min(3).max(100),
  code: z.string(),
  capacity: z.number(),
});

export type courseSchema = z.infer<typeof courseStruct>;
