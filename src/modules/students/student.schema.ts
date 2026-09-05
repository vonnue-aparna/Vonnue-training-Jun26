import z from "zod";

export const studentStructure = z.object({
  first_name: z.string().min(2).max(50),
  last_name: z.string().min(2).max(50),
  email: z.email(),
  date_of_birth: z.date(),
  enrollment_date: z.date(),
});

export type studentSchema = z.infer<typeof studentStructure>;
