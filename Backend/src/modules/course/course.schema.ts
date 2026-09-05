import {z} from "zod";

const courseSchema=z.object({
    tile:z.string().min(3).max(100),
    code:z.string(),
    capacity:z.number().min(1)
})