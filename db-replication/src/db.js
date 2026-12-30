import pg from 'pg';

const connect = (url) => new pg.Pool({ connectionString: url, connectionTimeoutMillis: 2000 });

export const primary = connect(process.env.PRIMARY_URL ?? 'postgres://postgres:postgres@localhost:5432/app');
export const replica = connect(process.env.REPLICA_URL ?? 'postgres://postgres:postgres@localhost:5433/app');

primary.on('error', (err) => console.error('Primary error:', err.message));
replica.on('error', (err) => console.error('Replica error:', err.message));

// All writes go to the primary.
// "position" says how far the primary's change log had got after this write.
export async function write(sql, params) {
  const result = await primary.query(sql, params);
  const { rows } = await primary.query('SELECT pg_current_wal_lsn() AS position');
  return { rows: result.rows, position: rows[0].position };
}

// Reads go to the replica, unless it is down or hasn't caught up to "position"
export async function read(sql, params, position) {
  try {
    if (await hasCaughtUp(position)) {
      const { rows } = await replica.query(sql, params);
      return { rows, servedBy: 'replica' };
    }
  } catch (err) {
    console.error('Replica failed, using primary:', err.message);
  }
  const { rows } = await primary.query(sql, params);
  return { rows, servedBy: 'primary' };
}

async function hasCaughtUp(position) {
  if (!position) return true; // this user hasn't written anything recently
  const { rows } = await replica.query(
    'SELECT pg_last_wal_replay_lsn() >= $1::pg_lsn AS ok',
    [position]
  );
  return rows[0].ok;
}
