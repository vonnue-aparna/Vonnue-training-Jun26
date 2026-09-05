import z from "zod"

export const RetrievalQuerySchema = z.object({
    pageSize: z.number().min(1).optional(),
    skipPages: z.number().positive().optional().default(0),
    sortBy: z.string().optional(),
    search: z.string().optional()
})

export type RetrievalQuery = z.infer<typeof RetrievalQuerySchema>
