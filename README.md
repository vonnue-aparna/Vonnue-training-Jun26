# Vonnue Training - June 2026

This repository is used for the trainee assessment submissions.

# All Routes

```
Method          Path            Description
GET         /students           Paginated, searchable, sortable list of students
GET         /students/:id       Single student, including enrolled courses
POST        /students           Create a student
PATCH       /students/:id       Update a student
DELETE      /students/:id       Delete a student
GET         /coursesList        all courses with remaining seats
POST        /courses            Create a course
POST        /students/:id/enroll Enroll a student in a course (body: courseId)
DELETE      /students/:id/enroll/:courseId Unenroll a student from a course
```
