import pg from 'pg';

const MAIN = process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/shortener';

export const mainDb = new pg.Pool({ connectionString: MAIN });
// Use a replica if there is one, otherwise read from the main database
export const readDb = process.env.REPLICA_URL
  ? new pg.Pool({ connectionString: process.env.REPLICA_URL })
  : mainDb;

for (const pool of new Set([mainDb, readDb])) {
  pool.on('error', (err) => console.error('Database error:', err.message));
}
