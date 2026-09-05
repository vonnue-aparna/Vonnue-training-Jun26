import express, {
  json,
  type Express,
  type Request,
  type Response,
} from "express";
import { prisma } from "./lib/prisma";
import studentRoutes from "./module/students/students.routes";
import courseRoutes from "./module/courses/courses.routes";

const app: Express = express();

app.use(json());

app.get("/health", (req: Request, res: Response) => {
  prisma.$queryRaw`SELECT 1`;
  res.json({
    status: "up",
  });
});

app.use("/students", studentRoutes);
app.use("/courses", courseRoutes);

export default app;
