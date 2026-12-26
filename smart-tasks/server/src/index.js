import './config.js';
import express from 'express';
import mongoose from 'mongoose';
import router from './routes/v1/tasks.js'
import { connectDb } from './db.js';
import { setupSwagger } from './swagger.js';
import { config } from 'zod';

const app = express();
const PORT = Number(config.PORT) || 3000;

app.use(express.json());

app.use('/api/v1/tasks', router)
setupSwagger(app);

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
    console.log(`Server is running on port ${PORT}`)
})
