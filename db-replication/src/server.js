import express from 'express';
import cookieParser from 'cookie-parser';
import { primary, read, write } from './db.js';

const app = express();
app.use(express.json());
app.use(cookieParser());

app.post('/notes', async (req, res) => {
  const text = req.body?.text;
  if (typeof text !== 'string' || !text) return res.status(400).json({ error: 'text is required' });

  const { rows, position } = await write('INSERT INTO notes (text) VALUES ($1) RETURNING *', [text]);
  // Remember this user's last write, so they always see their own changes
  res.cookie('db_position', position, { httpOnly: true, sameSite: 'lax', maxAge: 60_000 });
  res.status(201).json(rows[0]);
});

app.get('/notes', async (req, res) => {
  const cookie = req.cookies.db_position;
  const position = /^[0-9A-F]{1,8}\/[0-9A-F]{1,8}$/.test(cookie) ? cookie : null;
  const { rows, servedBy } = await read('SELECT * FROM notes ORDER BY id DESC LIMIT 20', [], position);
  res.json({ servedBy, notes: rows });
});

// Is the replica connected, and how far behind is it? (Protect this route in production)
app.get('/replication', async (req, res) => {
  const { rows } = await primary.query(`
    SELECT client_addr, state, sync_state,
           pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn)::int8 AS bytes_behind
    FROM pg_stat_replication`);
  res.json({ replicas: rows });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status ?? 500;
  if (status >= 500) console.error(err.message);
  res.status(status).json({ error: status >= 500 ? 'Something went wrong' : err.message });
});

app.listen(3000, () => console.log('Running on http://localhost:3000'));
