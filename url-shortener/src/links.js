import { randomInt } from 'node:crypto';
import { mainDb, readDb } from './db.js';
import { getCached, saveToCache } from './cache.js';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export function makeCode() {
  return Array.from({ length: 7 }, () => CHARS[randomInt(CHARS.length)]).join('');
}

export async function createLink(longUrl, expiresAt, generate = makeCode) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    const code = generate();
    const result = await mainDb.query(
      `INSERT INTO links (short_code, long_url, expires_at)
       VALUES ($1, $2, $3)
       ON CONFLICT DO NOTHING`,
      [code, longUrl, expiresAt]
    );
    if (result.rowCount === 1) return code; // saved
    // rowCount 0 means the code is taken, so try another
  }
  throw new Error('Could not generate a unique code');
}

async function findIn(db, code) {
  const { rows } = await db.query(
    `SELECT long_url, expires_at FROM links
     WHERE short_code = $1 AND (expires_at IS NULL OR expires_at > now())`,
    [code]
  );
  return rows[0];
}

export async function findLongUrl(code) {
  const cached = await getCached(code);
  if (cached) return cached;

  let link = await findIn(readDb, code);
  // A new link may not have reached the replica yet
  if (!link && readDb !== mainDb) link = await findIn(mainDb, code);
  if (!link) return null;

  await saveToCache(code, link.long_url, link.expires_at);
  return link.long_url;
}
