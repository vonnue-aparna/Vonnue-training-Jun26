import express from "express";
import { prisma } from "./db/prisma.ts";
import { authRoutes } from "./modules/auth/auth_router.ts";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/error_middleware.ts";
import { studentRoutes } from "./modules/student/student_router.ts";

export const app = express();
app.use(express.json());

app.get("/health", async (request, response, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    response.json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    next(error);
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
