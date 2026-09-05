import { z } from "zod";

export const studentSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.email(),
  dateOfBirth: z.date(),
});

export const updateStudentSchema = z.object({
  firstName: z.string().min(2).max(50).optional(),
  lastName: z.string().min(2).max(50).optional(),
  email: z.email().optional(),
  dateOfBirth: z.date().optional(),
});

