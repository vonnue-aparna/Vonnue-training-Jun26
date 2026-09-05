import {
  createStudentService,
  getStudentByIdService,
  getStudentsService,
  updateStudentService,
  deleteStudentService,
} from "../services/students.services";

describe("Student Service", () => {
  test("should create a student", async () => {
    const student = await createStudentService(
      "neha",
      "tk",
      "neha@gamil.com",
      "01-01-2004",
      "27-03-2026",
    );

    expect(student).toMatchObject({
      firstName: "neha",
      lastName: "tk",
      email: "neha@gamil.com",
      dateOfBirth: "01-01-2004",
      enrollmentDate: "27-03-2026",
    });
  });

  test("should list students", async () => {
    const createdStudent = await createStudentService(
      "neha",
      "tk",
      "neha@gamil.com",
      "01-01-2004",
      "27-03-2026",
    );

    const students = await getStudentsService();

    expect(students.some((student) => student.id === createdStudent.id)).toBe(
      true,
    );
  });

  test("should get a student by ID", async () => {
    const createdStudent = await createStudentService(
      "neha",
      "tk",
      "neha@gamil.com",
      "01-01-2004",
      "27-03-2026",
    );

    const student = await getStudentByIdService(createdStudent.id);

    expect(student.id).toBe(createdStudent.id);
    expect(student.firstName).toBe("neha");
  });

  test("should update student firstname by ID", async () => {
    const createdStudent = await createStudentService(
      "neha",
      "tk",
      "neha@gamil.com",
      "01-01-2004",
      "27-03-2026",
    );

    const updatedstudent = await updateStudentService(
      createdStudent.id,
      "fiya",
    );

    expect(updatedstudent.id).toBe(createdStudent.id);
    expect(updatedstudent.firstName).toBe("fiya");
  });

  test("should throw an error when deleting a non-existent student", async () => {
    await expect(deleteStudentService(999)).rejects.toThrow(
      "Student not found",
    );
  });
});
