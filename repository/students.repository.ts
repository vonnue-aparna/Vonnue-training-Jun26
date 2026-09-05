import { prisma } from "../lib/prisma";

export async function createStudent(
  firstName: string,
  lastName: string,
  email: string,
  dateOfBirth: Date,
  enrollmentDate: Date,
) {
  const student = await prisma.student.create({
    data: {
      firstName: firstName,
      lastName: lastName,
      email: email,
      dateOfBirth: dateOfBirth,
      enrollmentDate: enrollmentDate,
    },
  });

  return student;
}

export async function getAllStudents() {
  const students = await prisma.student.findMany();

  return students.map((st) => ({
    id: st.id,
    firstName: st.firstName,
    lastName: st.lastName,
    email: st.email,
  }));
}

export async function getStudentById(id: number) {
  const st = await prisma.student.findUnique({
    where: {
      id: id,
    },
  });

  if (!st) {
    return null;
  }
  return {
    id: st.id,
    firstName: st.firstName,
    lastName: st.lastName,
    email: st.email,
  };
}

export async function updateStudentName(id: number, firstName: string) {
  const st = await prisma.student.update({
    where: {
      id: id,
    },
    data: {
      firstName: firstName,
    },
  });

  return {
    id: st.id,
    firstName: st.firstName,
  };
}

export async function deleteStudent(id: number) {
  const st = await prisma.student.delete({
    where: {
      id: id,
    },
  });

  return {
    id: st.id,
    firstName: st.firstName,
    lastName: st.lastName,
    email: st.email,
  };
}

export async function enrollCourse(
  id: number,
  title: string,
  code: string,
  capacity: number,
) {
  const course = await prisma.course.create({
    data: {
      id: id,
      title: title,
      code: code,
      capacity: capacity,
    },
  });

  return course;
}

export async function unenrollCourse(id: number, courseId: number) {
  const st = await prisma.course.delete({
    where: {
      id: courseId,
    },
  });

  return {
    courseId: st.id,
  };
}
