import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import router from './routes/tasks.js'
import { connectDb } from './db.js';

const app = express();
// `||` (logical OR), not `|` (bitwise OR): `"4000" | 3000` === 4024
const PORT = Number(process.env.PORT) || 3000;
// Identifies this instance so you can see which one served a request
const INSTANCE_ID = `${process.pid}@${PORT}`;

app.use(express.json());

// Tag every response with the instance that handled it
app.use((req, res, next) => {
  res.set('X-Served-By', INSTANCE_ID);
  next();
});

// Health check used by the load balancer.
// Reports unhealthy if the DB connection dropped, so the LB stops routing here.
app.get('/health', (req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ status: dbUp ? 'ok' : 'degraded', instance: INSTANCE_ID });
});

app.use('/api/tasks', router)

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

// Graceful shutdown: stop accepting new connections, let in-flight requests
// finish, then close the DB. Lets you restart instances one by one with no dropped requests.
function shutdown(signal) {
  console.log(`${INSTANCE_ID} received ${signal}, shutting down...`);
  server.close(async () => {
    await mongoose.disconnect();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref(); // force-exit if stuck
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
