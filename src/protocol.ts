import z from "zod"
import { StudentSchema } from "../generated-zod"

export const RetrievalQuerySchema = z.object({
    pageSize: z.number().min(1).optional(),
    skipPages: z.number().positive().optional().default(0),
    sortBy: z.string().optional(),
    search: z.string().optional()
})
export type RetrievalQuery = z.infer<typeof RetrievalQuerySchema>


export const RegisterStudentSchema = StudentSchema.pick({
    firstName: true,
    lastName: true,
    email: true
}).extend({
    firstName: z.string().min(2).max(50),
    lastName: z.string().min(2).max(50),
    email: z.email(),
    dateOfBirth: z.string()
})
export type RegisterStudent = z.infer<typeof RegisterStudentSchema>

