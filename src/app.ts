import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { authRouter } from "./modules/auth/auth.routes.ts";
import { prisma } from "./db/connect.ts";
import { authorize } from "./middleware/authorization.ts";
import { studentRouter } from "./modules/students/student.routes.ts";
import { errorHandler, routeNotFound } from "./middleware/errorhandler.ts";

export const httpServer = express();

httpServer.use(express.json());

httpServer.use("/auth", authRouter);

httpServer.use("/api/student", authorize, studentRouter);

httpServer.get(
  "/health",
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await prisma.$executeRaw`SELECT 1`;
    if (result) {
      res.status(200).json({
        message: "server and db are healthy",
      });
      return next();
    }
    res.status(500).json({
      message: "Internal Server error",
    });
    return next();
  },
);

httpServer.use(routeNotFound);
httpServer.use(errorHandler);
