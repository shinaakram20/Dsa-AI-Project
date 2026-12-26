import { mainDb } from './db.js';

let deleted;
do {
  // Small batches, so no single delete holds locks for long
  const result = await mainDb.query(
    `DELETE FROM links WHERE short_code IN (
       SELECT short_code FROM links WHERE expires_at < now() LIMIT 1000
     )`
  );
  deleted = result.rowCount;
  console.log(`Deleted ${deleted} expired links`);
} while (deleted === 1000);

await mainDb.end();
