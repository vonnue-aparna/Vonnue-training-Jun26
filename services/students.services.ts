import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudentName,
  deleteStudent,
  enrollCourse,
  unenrollCourse,
} from "../repository/students.repository";

export async function createStudentService(
  firstName: string,
  lastName: string,
  email: string,
  dateOfBirth: Date,
  enrollmentDate: Date,
) {
  if (!firstName || !lastName || !email || !dateOfBirth || !enrollmentDate) {
    throw new Error("Values not found");
  }

  const st = await createStudent(
    firstName,
    lastName,
    email,
    dateOfBirth,
    enrollmentDate,
  );

  return st;
}

export async function getStudentsService() {
  return await getAllStudents();
}

export async function getStudentByIdService(id: number) {
  const student = await getStudentById(id);

  if (!student) {
    throw new Error("Student not found");
  }

  return student;
}

export async function updateStudentService(id: number, firstName: string) {
  if (!id) {
    throw new Error("ID is required");
  }

  const student = await updateStudentName(id, firstName);

  if (!student) {
    throw new Error("Student not found");
  }

  return student;
}

export async function deleteStudentService(id: number) {
  const student = await deleteStudent(id);

  if (!student) {
    throw new Error("Student not found");
  }

  return student;
}

export async function enrollCourseService(
  courseId: number,
  title: string,
  code: string,
  capacity: number,
) {
  if (!courseId) {
    throw new Error("CourseId not found");
  }

  const c = await enrollCourse(courseId, title, code, capacity);

  return c;
}

export async function unenrollCourseService(id: number, courseId: number) {
  const c = await unenrollCourse(id, courseId);
  if (!c) {
    throw new Error("Not found");
  }

  return c;
}
