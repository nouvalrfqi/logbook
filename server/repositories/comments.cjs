const db = require('../db.cjs');

const SECTION_TABLES = {
  KEKUATAN: 'kekuatan_realisasi',
  MY_HOPE: 'my_hopes',
  DOMINANT_ACTIVITY: 'dominant_activities',
  PERSONAL_TARGET: 'personal_targets',
  PLAN_RIIL: 'plan_realisasi_log',
  RENCANA_KERJA: 'rencana_kerja_tahunan',
  PROSPEK: 'prospek_items',
};

const SECTIONS = Object.keys(SECTION_TABLES);

function mapComment(row) {
  return {
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    reviewer_id: Number(row.reviewer_id),
    section: row.section,
    record_id: row.record_id === null || row.record_id === undefined ? null : Number(row.record_id),
    body: row.body,
    created_at: row.created_at,
    updated_at: row.updated_at,
    edited: Boolean(row.edited),
    reviewer_name: row.reviewer_name || '',
    reviewer_role: row.reviewer_role || '',
  };
}

/**
 * employeeIds === null berarti semua pegawai (RCEO).
 */
async function listComments({ employeeIds, section, recordId } = {}) {
  const params = [];
  const clauses = [];

  if (employeeIds !== null) {
    if (!Array.isArray(employeeIds) || employeeIds.length === 0) return [];
    params.push(employeeIds);
    clauses.push(`c.employee_id = ANY($${params.length}::bigint[])`);
  }
  if (section) {
    params.push(section);
    clauses.push(`c.section = $${params.length}`);
  }
  if (recordId !== undefined && recordId !== null) {
    params.push(Number(recordId));
    clauses.push(`c.record_id = $${params.length}`);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const result = await db.query(
    `SELECT c.id, c.employee_id, c.reviewer_id, c.section, c.record_id, c.body,
            to_char(c.created_at, 'YYYY-MM-DD"T"HH24:MI:SSOF') AS created_at,
            to_char(c.updated_at, 'YYYY-MM-DD"T"HH24:MI:SSOF') AS updated_at,
            (c.updated_at > c.created_at) AS edited,
            u.nama AS reviewer_name, u.role AS reviewer_role
     FROM supervisory_comments c
     JOIN users u ON u.id = c.reviewer_id
     ${where}
     ORDER BY c.created_at, c.id`,
    params
  );
  return result.rows.map(mapComment);
}

async function listKekuatanTanggapan(employeeIds) {
  const comments = await listComments({ employeeIds, section: 'KEKUATAN' });
  return comments
    .filter((comment) => comment.record_id !== null)
    .map((comment) => ({
      id: comment.id,
      kekuatan_realisasi_id: comment.record_id,
      responder_id: comment.reviewer_id,
      isi: comment.body,
      created_at: comment.created_at,
    }));
}

async function verifyRecordOwnership(section, recordId, employeeId) {
  if (recordId === null || recordId === undefined) return;
  const table = SECTION_TABLES[section];
  if (!table) throw new Error('SECTION_TIDAK_VALID');
  const result = await db.query(`SELECT id FROM ${table} WHERE id = $1 AND employee_id = $2`, [
    Number(recordId),
    Number(employeeId),
  ]);
  if (result.rowCount === 0) throw new Error('CATATAN_TIDAK_DITEMUKAN');
}

/**
 * Satu reviewer hanya punya satu komentar per section/record.
 * Memanggil ulang untuk key yang sama akan mengedit komentar tersebut.
 * Key memuat reviewer_id, sehingga reviewer lain tidak bisa menimpanya.
 */
async function createComment({ employeeId, reviewerId, section, recordId, body }) {
  if (!SECTIONS.includes(section)) throw new Error('SECTION_TIDAK_VALID');
  const trimmed = String(body || '').trim();
  if (!trimmed) throw new Error('ISI_WAJIB');
  if (trimmed.length > 2000) throw new Error('ISI_TERLALU_PANJANG');

  const normalizedRecordId =
    recordId === undefined || recordId === null || recordId === '' ? null : Number(recordId);
  await verifyRecordOwnership(section, normalizedRecordId, employeeId);

  const returning = `
    RETURNING id, employee_id, reviewer_id, section, record_id, body,
      to_char(created_at, 'YYYY-MM-DD"T"HH24:MI:SSOF') AS created_at,
      to_char(updated_at, 'YYYY-MM-DD"T"HH24:MI:SSOF') AS updated_at,
      (updated_at > created_at) AS edited`;

  const result =
    normalizedRecordId === null
      ? await db.query(
          `INSERT INTO supervisory_comments (employee_id, reviewer_id, section, record_id, body)
           VALUES ($1, $2, $3, NULL, $4)
           ON CONFLICT (employee_id, section, reviewer_id) WHERE record_id IS NULL
           DO UPDATE SET body = EXCLUDED.body, updated_at = now()
           ${returning}`,
          [employeeId, reviewerId, section, trimmed]
        )
      : await db.query(
          `INSERT INTO supervisory_comments (employee_id, reviewer_id, section, record_id, body)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (employee_id, section, record_id, reviewer_id) WHERE record_id IS NOT NULL
           DO UPDATE SET body = EXCLUDED.body, updated_at = now()
           ${returning}`,
          [employeeId, reviewerId, section, normalizedRecordId, trimmed]
        );

  const row = result.rows[0];
  return mapComment({ ...row, reviewer_name: '', reviewer_role: '' });
}

module.exports = { SECTIONS, listComments, listKekuatanTanggapan, createComment };
