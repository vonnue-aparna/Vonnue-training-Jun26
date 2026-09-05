import express, { type Express, type Request, type Response } from "express";
import { prisma } from "./db/prisma";
import { authRoutes } from "./modules/auth/auth.routes";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";

export const app = express();

app.get("/", (_req: Request, res: Response) => {
  res.send("Welcome to home page");
});

app.get("/health", async (_req: Request, res: Response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    console.log("Databse connection failed");
    return;
  }
});

// app.listen(3000);

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
