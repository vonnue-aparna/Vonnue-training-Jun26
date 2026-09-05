import express, { type Request, type Response } from "express";
import argon2 from "argon2";
import { expressjwt } from "express-jwt";
import * as service from "../service/academy";

const app = express();

app.use(express.json({ limit: "100kb" }));

// LOGGER
app.use((req, res, next) => {
	console.log(`${req.method} body: ${JSON.stringify(req.body)}`);
	next();
});

// STUDENT

app.get("/student", async (req, res) => {
	// const students =
});

app.post("/student", async (req, res) => {
	await service.registerStudent(req.body);
	res.status(201).json({
		message: "Student registered",
	});
});

app.post("/student/:id/enroll", async (req, res) => {
	res
		.status(200)
		.json(await service.enrollStudent(req.params.id, req.body.courseId));
});

app.get("/student/:id", async (req, res) => {
	res.status(200).json(await service.getStudent(req.params.id));
});

// COURSE
app.post("/courses", async (req, res) => {
	await service.createCourse(req.body);
});

// ERROR HANDLER
// @ts-ignore
app.use((err, req, res, next) => {
	console.log("Error", err.message);
	res.status(500).json({
		message: err,
	});
});
// app.use("/student", studentRoutes)

app.listen(3000, () => {
	console.log("Server started");
});
