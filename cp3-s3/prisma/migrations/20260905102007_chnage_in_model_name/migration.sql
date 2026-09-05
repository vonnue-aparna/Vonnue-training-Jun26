/*
  Warnings:

  - You are about to drop the `Course` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Student` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Course" DROP CONSTRAINT "Course_student_id_fkey";

-- DropForeignKey
ALTER TABLE "Student" DROP CONSTRAINT "Student_enrolled_course_id_fkey";

-- DropTable
DROP TABLE "Course";

-- DropTable
DROP TABLE "Student";

-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "STUDENT" (
    "id" TEXT NOT NULL,
    "firstname" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "enrollmentDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "enrolled_course_id" TEXT NOT NULL,

    CONSTRAINT "STUDENT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "COURSE" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "capacity" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,

    CONSTRAINT "COURSE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "USER" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "USER_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "STUDENT_email_key" ON "STUDENT"("email");

-- CreateIndex
CREATE UNIQUE INDEX "COURSE_code_key" ON "COURSE"("code");

-- CreateIndex
CREATE UNIQUE INDEX "USER_email_key" ON "USER"("email");

-- AddForeignKey
ALTER TABLE "STUDENT" ADD CONSTRAINT "STUDENT_enrolled_course_id_fkey" FOREIGN KEY ("enrolled_course_id") REFERENCES "COURSE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COURSE" ADD CONSTRAINT "COURSE_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "STUDENT"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
