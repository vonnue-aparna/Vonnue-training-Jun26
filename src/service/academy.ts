import { RetrievalQuerySchema, type RetrievalQuery } from "../protocol";

export function getAllStudents(query: RetrievalQuery) {
    RetrievalQuerySchema.strict().parse(query)

    
}