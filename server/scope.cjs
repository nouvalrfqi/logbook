const db = require('./db.cjs');

/**
 * ID pegawai yang data logbook-nya boleh dibaca oleh sesi ini.
 * - RCEO  -> null (semua)
 * - ADMIN -> [] (tidak punya akses logbook)
 * - STAFF -> dirinya
 * - BM    -> dirinya + STAFF satu cabang
 */
async function employeeIdsFor(user) {
  if (!user) return [];
  if (user.role === 'RCEO') return null;
  if (user.role === 'ADMIN') return [];
  if (user.role === 'STAFF') return [Number(user.id)];

  const result = await db.query(
    "SELECT id FROM users WHERE role = 'STAFF' AND branch_id = $1 AND active = TRUE",
    [user.branch_id]
  );
  return [Number(user.id), ...result.rows.map((row) => Number(row.id))];
}

/**
 * ID cabang yang catatan general-nya boleh dibaca.
 * - RCEO  -> null (semua)
 * - ADMIN -> [] (tidak punya akses cabang)
 * - STAFF/BM -> cabangnya sendiri
 */
function branchIdsFor(user) {
  if (!user) return [];
  if (user.role === 'RCEO') return null;
  if (user.role === 'ADMIN') return [];
  return user.branch_id ? [Number(user.branch_id)] : [];
}

module.exports = { employeeIdsFor, branchIdsFor };
