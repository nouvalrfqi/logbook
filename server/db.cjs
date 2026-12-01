const { Pool } = require('pg');
const config = require('./config.cjs');

config.loadEnvFiles();

function createPool() {
  const connectionString = String(process.env.DATABASE_URL || '').trim();
  if (connectionString) {
    return new Pool({ connectionString });
  }
  return new Pool({
    host: process.env.PGHOST || 'localhost',
    port: Number(process.env.PGPORT || 5432),
    database: process.env.PGDATABASE || 'logbook',
    user: process.env.PGUSER || undefined,
    password: process.env.PGPASSWORD || undefined,
  });
}

const pool = createPool();

function query(text, params) {
  return pool.query(text, params);
}

async function withTransaction(fn) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

async function closePool() {
  await pool.end();
}

module.exports = { pool, query, withTransaction, closePool, createPool };
