MethodPathDescription
GET/studentsPaginated, searchable, sortable list of students
GET/students/:idSingle student, including enrolled courses
POST/studentsCreate a student
PATCH/students/:idUpdate a student
DELETE/students/:idDelete a student
GET/coursesList all courses with remaining seats
POST/coursesCreate a course
POST/students/:id/enrollEnroll a student in a course (body: courseId)
DELETE/students/:id/enroll/:courseIdUnenroll a student from a course

MethodPathDescription
POST/auth/registerCreate a new user account (email, password)
POST/auth/loginAuthenticate and receive a JWT
GET/auth/meReturn the current authenticated user
(protected)
