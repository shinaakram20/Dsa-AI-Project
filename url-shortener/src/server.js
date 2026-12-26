import express from 'express';
import { createLink, findLongUrl } from './links.js';

const PORT = process.env.PORT ?? 3000;
const BASE_URL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

const app = express();
app.use(express.json({ limit: '10kb' }));

function parseLongUrl(value) {
  if (typeof value !== 'string' || value.length > 2048) return null;
  if (!URL.canParse(value)) return null;
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol)) return null; // blocks javascript: links
  if (url.host === new URL(BASE_URL).host) return null; // blocks redirect loops
  return url.href;
}

app.post('/links', async (req, res) => {
  const { longUrl, expiresAt } = req.body ?? {};

  const url = parseLongUrl(longUrl);
  if (!url) return res.status(400).json({ error: 'A valid http or https longUrl is required' });

  const expiry = expiresAt ? new Date(expiresAt) : null;
  if (expiry && !(expiry > new Date())) {
    return res.status(400).json({ error: 'expiresAt must be a future date' });
  }

  const code = await createLink(url, expiry);
  res.status(201).json({ shortUrl: `${BASE_URL}/${code}` });
});

app.get('/:code', async (req, res) => {
  const { code } = req.params;
  const longUrl = /^[A-Za-z0-9]{7}$/.test(code) ? await findLongUrl(code) : null;
  if (!longUrl) return res.status(404).json({ error: 'Link not found or expired' });
  res.redirect(302, longUrl);
});

// Express 5 sends errors from async routes here
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Something went wrong' : err.message });
});

app.listen(PORT, () => console.log(`Running on ${BASE_URL}`));
