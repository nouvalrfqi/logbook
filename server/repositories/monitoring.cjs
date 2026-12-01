const db = require('../db.cjs');
const { canReviewEmployee } = require('../authz.cjs');
const usersRepo = require('./users.cjs');

const COUNT_SELECT = `
  SELECT u.id, u.nama, u.nip, u.jabatan, u.role, u.active, u.branch_id,
         b.name AS branch_name, a.name AS area_name,
         (SELECT count(*)::int FROM kekuatan_realisasi k WHERE k.employee_id = u.id) AS kekuatan_count,
         (SELECT count(*)::int FROM dominant_activities d WHERE d.employee_id = u.id) AS dominant_count,
         (SELECT count(*)::int FROM prospek_items p WHERE p.employee_id = u.id) AS prospek_count,
         (SELECT count(*)::int FROM my_hopes h WHERE h.employee_id = u.id) AS hope_count,
         (SELECT count(*)::int FROM personal_targets t WHERE t.employee_id = u.id) AS target_count,
         (SELECT count(*)::int FROM rencana_kerja_tahunan r WHERE r.employee_id = u.id) AS rencana_count,
         (SELECT count(*)::int FROM plan_realisasi_log l WHERE l.employee_id = u.id) AS plan_count
  FROM users u
  LEFT JOIN branches b ON b.id = u.branch_id
  LEFT JOIN areas a ON a.id = b.area_id
`;

function mapTarget(row) {
  return {
    id: Number(row.id),
    nama: row.nama,
    nip: row.nip,
    jabatan: row.jabatan || '',
    role: row.role,
    active: row.active !== false,
    branch_id: row.branch_id === null ? null : Number(row.branch_id),
    branch_name: row.branch_name || '',
    area_name: row.area_name || '',
    counts: {
      kekuatan: Number(row.kekuatan_count),
      dominant: Number(row.dominant_count),
      prospek: Number(row.prospek_count),
      hope: Number(row.hope_count),
      target: Number(row.target_count),
      rencana: Number(row.rencana_count),
      plan: Number(row.plan_count),
    },
  };
}

/**
 * Daftar pegawai yang boleh dipantau oleh reviewer.
 * RCEO: semua STAFF + BM. BM: STAFF di cabangnya.
 */
async function listTargets(reviewer) {
  if (!reviewer) return [];
  let result;
  if (reviewer.role === 'RCEO') {
    result = await db.query(
      `${COUNT_SELECT} WHERE u.role IN ('STAFF', 'BM') AND u.active = TRUE ORDER BY u.nama`
    );
  } else if (reviewer.role === 'BM') {
    result = await db.query(
      `${COUNT_SELECT} WHERE u.role = 'STAFF' AND u.branch_id = $1 AND u.active = TRUE ORDER BY u.nama`,
      [reviewer.branch_id]
    );
  } else {
    return [];
  }
  return result.rows.map(mapTarget);
}

async function getTarget(targetId) {
  const result = await db.query(`${COUNT_SELECT} WHERE u.id = $1`, [targetId]);
  if (result.rowCount === 0) return null;
  return result.rows[0];
}

async function resolveTarget(reviewer, targetId) {
  const row = await getTarget(targetId);
  if (!row) return null;
  const target = usersRepo.toPublicUser(row);
  return canReviewEmployee(reviewer, target) ? target : null;
}

module.exports = { listTargets, getTarget, resolveTarget };
