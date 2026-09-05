import { test, describe, expect } from "vitest";
import request from "supertest";
import { app } from "../src/app";
import { prisma } from "../lib/prisma";
import { StudentCreateQuery } from "../src/modules/student/student.schema";

describe("GET /students", () => {
    test("get /", async () => {
        const response = await request(app).get("/students");
        console.log(response.body);
        expect(response.body).toHaveProperty("data");
    });
    test("get /:id", async () => {
        const id = "625c19e4-5cb9-41cb-8ba7-6a5cf770cfd8";
        const response = await request(app).get(`/students/${id}`);
        const { data } = response.body;
        expect(response.body).toHaveProperty("data");
        expect(data.id).toBe(id);
    });
    // test("post /", async () => {
    //     const student: StudentCreateQuery = {
    //         first_name: "test_student",
    //         last_name: "1",
    //         email: "test@mail.com",
    //         dob: "2004-05-20",
    //     };
    //     const response = await request(app).post("/students").send(student);
    //     console.log(response.status);
    //     console.log(response.error);
    // });
});
