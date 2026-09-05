import  dotenv from "dotenv"
import {z} from "zod"

dotenv.config()

const envSchema = z.object({
    NODE_ENV:  z.enum(["testcp3"]),
    PORT: z.coerce.number().int().positive(),
    DATABASE_URL: z.string().min(1),
    JWT_SECERT: z.string().min(1),
    JWT_EXPIRES_IN: z.string().regex(/^(\d+(s|m|h|d)$)/)
})

const parsed = envSchema.safeParse(process.env)

if(!parsed.success){
    throw new Error(`Invalid enviroment variable ${parsed.error.message}`)
}

export const env = parsed.data