import z from "zod";

export const AuthRegisterSchema = z.object({
    email: z.email(),
    password: z.string().min(8).max(20),
});

export type AuthRegisterInput = z.infer<typeof AuthRegisterSchema>;
