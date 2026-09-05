import z from "zod";

export const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export type loginInput = z.infer<typeof registerSchema>;
export type registerInput = z.infer<typeof loginSchema>;
