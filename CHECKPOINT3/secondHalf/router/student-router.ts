import Router from 'express';
import { authentication } from '../middleware/auth.middleware';
export const studentRouter=Router();
import{listStudents,createStudent,viewStudent,DeleteStudent} from '../controller/student-controller.ts'
studentRouter.get('/students',authentication,listStudents);
studentRouter.get('/students/:id',authentication,viewStudent);
studentRouter.post('/students',authentication,createStudent)
studentRouter.patch('/students/:id',authentication);
studentRouter.delete('/students/:id',authentication,DeleteStudent);