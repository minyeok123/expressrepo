import express from 'express';
import mongoose from 'mongoose';
import { DATABASE_URL, PORT } from './constants.js';
import Task from './task.js';

await mongoose.connect(DATABASE_URL);

const app = express();
app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('hello world');
// });

app.post('/tasks', async (req, res) => {
  const newTask = await Task.create(req.body);

  res.status(201).send(newTask);
});

app.get('/tasks', async (req, res) => {
  /** 쿼리 파라미터
   *  - sort: 'oldest'인 경우 오래된 태스크 기준, 나머지 경우 새로운 태스크 기준
   *  - count: 태스크 개수
   */
  const sort = req.query.sort;
  const count = Number(req.query.count) || 0;
  if (count === 0) {
    return res.json([]);
  }

  const sortOption = sort === `oldest` ? ['createdAt', 'asc'] : ['createdAt', 'desc'];

  const tasks = await Task.find().limit(count).sort([sortOption]);
  res.send(tasks);
});

app.get('/tasks/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task) {
    res.send(task);
  } else {
    res.status(404).send({ Message: 'cannot find given id' });
  }
});

app.patch('/tasks/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task) {
    const { body } = req;
    Object.keys(body).forEach((key) => {
      task[key] = body[key];
    });
    await task.save(); //몽고디비에 저장해주는 과정
    res.send(task);
  } else {
    res.status(404).send({ message: `해당 id를 찾을 수 없습니다.` });
  }
});

app.delete('/tasks/:id', async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (task) {
    res.sendStatus(200);
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

app.listen(PORT, (err) => {
  console.log('Server Started');
  console.log(err);
});
