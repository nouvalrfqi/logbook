const db = require('../db.cjs');

function mapBranchComment(row) {
  return {
    id: Number(row.id),
    branch_id: Number(row.branch_id),
    reviewer_id: Number(row.reviewer_id),
    body: row.body,
    created_at: row.created_at,
    updated_at: row.updated_at,
    edited: Boolean(row.edited),
    reviewer_name: row.reviewer_name || '',
    reviewer_role: row.reviewer_role || '',
  };
}

/**
 * branchIds === null berarti semua cabang (RCEO).
 */
async function listBranchComments({ branchIds } = {}) {
  const params = [];
  const clauses = [];

  if (branchIds !== null) {
    if (!Array.isArray(branchIds) || branchIds.length === 0) return [];
    params.push(branchIds);
    clauses.push(`c.branch_id = ANY($1::bigint[])`);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const result = await db.query(
    `SELECT c.id, c.branch_id, c.reviewer_id, c.body,
            to_char(c.created_at, 'YYYY-MM-DD"T"HH24:MI:SSOF') AS created_at,
            to_char(c.updated_at, 'YYYY-MM-DD"T"HH24:MI:SSOF') AS updated_at,
            (c.updated_at > c.created_at) AS edited,
            u.nama AS reviewer_name, u.role AS reviewer_role
     FROM branch_comments c
     JOIN users u ON u.id = c.reviewer_id
     ${where}
     ORDER BY c.created_at, c.id`,
    params
  );
  return result.rows.map(mapBranchComment);
}

async function createBranchComment({ branchId, reviewerId, body }) {
  const normalizedBranchId = Number(branchId);
  const normalizedReviewerId = Number(reviewerId);
  if (!normalizedBranchId) throw new Error('CABANG_WAJIB');

  const trimmed = String(body || '').trim();
  if (!trimmed) throw new Error('ISI_WAJIB');
  if (trimmed.length > 2000) throw new Error('ISI_TERLALU_PANJANG');

  const branch = await db.query('SELECT id FROM branches WHERE id = $1', [normalizedBranchId]);
  if (branch.rowCount === 0) throw new Error('CABANG_TIDAK_DITEMUKAN');

  const result = await db.query(
    `INSERT INTO branch_comments (branch_id, reviewer_id, body)
     VALUES ($1, $2, $3)
     ON CONFLICT (branch_id, reviewer_id)
     DO UPDATE SET body = EXCLUDED.body, updated_at = now()
     RETURNING id, branch_id, reviewer_id, body,
       to_char(created_at, 'YYYY-MM-DD"T"HH24:MI:SSOF') AS created_at,
       to_char(updated_at, 'YYYY-MM-DD"T"HH24:MI:SSOF') AS updated_at,
       (updated_at > created_at) AS edited`,
    [normalizedBranchId, normalizedReviewerId, trimmed]
  );

  const reviewer = await db.query('SELECT nama, role FROM users WHERE id = $1', [normalizedReviewerId]);
  const row = result.rows[0];
  return mapBranchComment({
    ...row,
    reviewer_name: reviewer.rows[0]?.nama || '',
    reviewer_role: reviewer.rows[0]?.role || '',
  });
}

module.exports = { listBranchComments, createBranchComment };
