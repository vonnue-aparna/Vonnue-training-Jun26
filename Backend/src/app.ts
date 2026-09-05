import express from "express";
import { authRoutes } from "./modules/user/user.router";
import { studentRoutes } from "./modules/student/student.router";
import { errorHandler } from "./middleware/errorhandler";
import { notFoundHandler } from "./middleware/errorhandler";
const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    ok: true,
  });
});

app.use("/api", authRoutes);
app.use("/student", studentRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
