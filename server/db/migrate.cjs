const fs = require('fs');
const path = require('path');
const { withTransaction, closePool } = require('../db.cjs');

const MIGRATIONS_DIR = path.join(__dirname, 'migrations');

async function ensureMigrationsTable(client) {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name       TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
}

async function appliedMigrations(client) {
  const result = await client.query('SELECT name FROM schema_migrations');
  return new Set(result.rows.map((row) => row.name));
}

async function runMigrations() {
  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  await withTransaction(async (client) => {
    await ensureMigrationsTable(client);
    const applied = await appliedMigrations(client);

    for (const file of files) {
      if (applied.has(file)) {
        console.log(`[db] skip ${file} (sudah diterapkan)`);
        continue;
      }
      const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf8');
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
      console.log(`[db] applied ${file}`);
    }
  });
}

if (require.main === module) {
  runMigrations()
    .then(() => {
      console.log('[db] migrasi selesai.');
    })
    .catch((error) => {
      console.error('[db] migrasi gagal:', error.message);
      process.exitCode = 1;
    })
    .finally(() => closePool());
}

module.exports = { runMigrations };
