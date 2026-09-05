import "dotenv/config";
import dotenv from "dotenv";
import { PrismaClient } from "../../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const url = process.env.DATABASE_URL;
console.log(url);

dotenv.config({ path: "../../.env" });
const adapter = new PrismaPg({
  connectionString:
    "postgresql://sravan.jyothis:password@localhost:5432/checkpointdb",
});
export const prisma = new PrismaClient({ adapter });
