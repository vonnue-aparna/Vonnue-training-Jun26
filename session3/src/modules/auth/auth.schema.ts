import { email, z } from "zod";

export const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(8, { message: "Should be 8 characters or more." }),
});
export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
