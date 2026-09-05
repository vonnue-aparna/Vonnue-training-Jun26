import express from "express";
import studentRouter from "./router/students.routes";

export const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
  });
});

app.use('/students', studentRouter)