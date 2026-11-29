import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import tasksRouter from './routes/tasks.js'
import { connectDb } from './db.js';

const app = express();
// `||` (logical OR), not `|` (bitwise OR): `"4000" | 3000` === 4024
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use('/api/tasks', tasksRouter)

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid task id' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
})

await connectDb();
const server = app.listen(PORT, () => {
    console.log(`Server ${INSTANCE_ID} is running on port ${PORT}`)
})

