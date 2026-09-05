import express from 'express'
import {studentRouter} from './router/student-router.ts'
import { Logger } from './middleware/logger';
import{authRouter} from './router/auth-router.ts'
import {notFoundError} from './middleware/error.ts'
export const app=express();
app.use(express.json());
app.use(Logger);

app.use(studentRouter);
app.use(notFoundError);

