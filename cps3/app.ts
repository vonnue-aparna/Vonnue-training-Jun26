import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Student');
});

app.get('/student',);
app.get('/student/:id');
app.post('/student');
app.patch('/student/:id');
app.delete('/students/:id');
app.get('/courses');
app.post('/courses');
app.post('/students/:id/enroll')

app.listen(3000);