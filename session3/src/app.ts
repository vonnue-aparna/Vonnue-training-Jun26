import express from "express";
import { prisma } from "./db/prisma.ts";
import { authRoutes } from "./modules/auth/auth.routes.ts";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/error.middleware.ts";

export const app = express();
app.use(express.json());

app.set("json spaces", 2);

app.get("/health", async (_request, response, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    response.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error(error);
    next(error);
  }
});
app.use("/auth", authRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
