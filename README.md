## PRIMSA SCHEMA AND REST API

Routes:
GET    /students
GET    /students/:id
POST   /students
PATCH  /students/:id
DELETE /students/:id
POST   /students/:id/enroll
DELETE /students/:id/enroll/:courseId

To run the API:
```
node server.ts
```

Try: 
To Create a student:
```
POST http://localhost/3000/students

```

To get all students:

```
GET http://localhost/3000/students

```
etc.