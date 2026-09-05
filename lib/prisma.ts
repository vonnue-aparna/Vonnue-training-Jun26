import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import "dotenv/config";
const connectionString = `${process.env.DATABASE_URL}`;

export function createPrismaClient(connectionString: string) {
    const adapter = new PrismaPg({ connectionString });

    return new PrismaClient({ adapter });
}

export const prisma = createPrismaClient(connectionString);
