// src/server.js
import { config } from './config.js';
import { connectDB } from './db.js';
import { createApp } from './app.js';

process.on('unhandledRejection', (err) => {
  console.error('Unhandled promise rejection:', err);
  process.exit(1);
});

await connectDB();
const app = createApp();
app.listen(config.PORT, () => {
  console.log(`API listening on http://localhost:${config.PORT}`);
});