import z from "zod";

export const adminCred = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export type adminSchema = z.infer<typeof adminCred>;
