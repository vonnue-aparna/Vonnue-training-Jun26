-- CreateTable
CREATE TABLE "Enrollments" (
    "id" SERIAL NOT NULL,
    "studentid" INTEGER,
    "courseid" INTEGER,

    CONSTRAINT "Enrollments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Enrollments" ADD CONSTRAINT "Enrollments_courseid_fkey" FOREIGN KEY ("courseid") REFERENCES "Course"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Enrollments" ADD CONSTRAINT "Enrollments_studentid_fkey" FOREIGN KEY ("studentid") REFERENCES "Student"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
