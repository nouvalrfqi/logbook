const db = require('../db.cjs');
const { roleLabel } = require('../authz.cjs');

const BASE_SELECT = `
  SELECT u.id, u.nip, u.nama, u.jabatan, u.role, u.active, u.branch_id,
         u.semboyan_cabang, u.password_hash,
         COALESCE(b.name, '') AS branch_name,
         COALESCE(a.name, '') AS area_name,
         b.area_id AS area_id
  FROM users u
  LEFT JOIN branches b ON b.id = u.branch_id
  LEFT JOIN areas a ON a.id = b.area_id
`;

function toPublicUser(row) {
  if (!row) return null;
  const branchName = row.branch_name || '';
  return {
    id: Number(row.id),
    nip: row.nip,
    nama: row.nama,
    jabatan: row.jabatan || '',
    role: row.role,
    roleLabel: roleLabel(row.role),
    active: row.active !== false,
    branch_id: row.branch_id === null ? null : Number(row.branch_id),
    area_id: row.area_id === null || row.area_id === undefined ? null : Number(row.area_id),
    branch_name: branchName,
    area_name: row.area_name || '',
    kc_kcp: branchName || (row.area_name || '-'),
    semboyan_cabang: row.semboyan_cabang || '',
    passwordHash: '',
  };
}

async function findById(id) {
  const result = await db.query(`${BASE_SELECT} WHERE u.id = $1`, [id]);
  return result.rows[0] || null;
}

async function findByNip(nip) {
  const normalized = String(nip || '').trim().toLowerCase();
  if (!normalized) return null;
  const result = await db.query(`${BASE_SELECT} WHERE lower(u.nip) = $1`, [normalized]);
  return result.rows[0] || null;
}

async function listAll() {
  const result = await db.query(`${BASE_SELECT} ORDER BY u.role, u.nama`);
  return result.rows;
}

async function listBranchStaff(branchId) {
  const result = await db.query(
    `${BASE_SELECT} WHERE u.role = 'STAFF' AND u.branch_id = $1 AND u.active = TRUE ORDER BY u.nama`,
    [branchId]
  );
  return result.rows;
}

async function listByIds(ids) {
  const list = Array.isArray(ids) ? ids.filter((id) => Number.isFinite(Number(id))) : [];
  if (list.length === 0) return [];
  const result = await db.query(`${BASE_SELECT} WHERE u.id = ANY($1::bigint[]) ORDER BY u.nama`, [
    list,
  ]);
  return result.rows;
}

async function listReviewableTargets() {
  const result = await db.query(
    `${BASE_SELECT} WHERE u.role IN ('STAFF', 'BM') AND u.active = TRUE ORDER BY u.nama`
  );
  return result.rows;
}

function validateBranchAssignment(role, branchId) {
  if (role === 'STAFF' || role === 'BM') {
    if (!branchId) throw new Error('BRANCH_WAJIB');
  }
}

async function createUser(input, passwordHash) {
  const role = String(input.role || '').toUpperCase();
  if (!['STAFF', 'BM', 'RCEO', 'ADMIN'].includes(role)) {
    throw new Error('ROLE_TIDAK_VALID');
  }
  const nip = String(input.nip || '').trim();
  if (!nip) throw new Error('NIP_TIDAK_VALID');
  if (!passwordHash) throw new Error('PASSWORD_HASH_TIDAK_VALID');

  const existing = await findByNip(nip);
  if (existing) throw new Error('NIP_SUDAH_ADA');

  const branchId = input.branch_id ? Number(input.branch_id) : null;
  validateBranchAssignment(role, branchId);

  const result = await db.query(
    `INSERT INTO users (nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang)
     VALUES ($1, $2, $3, $4, $5, TRUE, $6, $7)
     RETURNING id`,
    [
      nip,
      String(input.nama || '').trim(),
      String(input.jabatan || '').trim(),
      passwordHash,
      role,
      branchId,
      String(input.semboyan_cabang || '').trim(),
    ]
  );
  return Number(result.rows[0].id);
}

async function updateUser(id, patch) {
  const current = await findById(id);
  if (!current) throw new Error('USER_TIDAK_DITEMUKAN');

  const nextRole = patch.role !== undefined ? String(patch.role).toUpperCase() : current.role;
  if (!['STAFF', 'BM', 'RCEO', 'ADMIN'].includes(nextRole)) {
    throw new Error('ROLE_TIDAK_VALID');
  }
  const nextBranch =
    patch.branch_id !== undefined
      ? patch.branch_id === null || patch.branch_id === ''
        ? null
        : Number(patch.branch_id)
      : current.branch_id;
  validateBranchAssignment(nextRole, nextBranch);

  const fields = [];
  const values = [];
  let index = 1;
  const push = (column, value) => {
    fields.push(`${column} = $${index}`);
    values.push(value);
    index += 1;
  };

  if (patch.nama !== undefined) push('nama', String(patch.nama || '').trim());
  if (patch.jabatan !== undefined) push('jabatan', String(patch.jabatan || '').trim());
  if (patch.semboyan_cabang !== undefined) {
    push('semboyan_cabang', String(patch.semboyan_cabang || '').trim());
  }
  if (patch.role !== undefined) push('role', nextRole);
  if (patch.branch_id !== undefined) push('branch_id', nextBranch);
  if (patch.active !== undefined) push('active', Boolean(patch.active));
  if (patch.password_hash !== undefined) push('password_hash', patch.password_hash);

  if (fields.length === 0) throw new Error('TIDAK_ADA_PERUBAHAN');

  push('updated_at', new Date());
  values.push(id);
  await db.query(`UPDATE users SET ${fields.join(', ')} WHERE id = $${index}`, values);
}

async function updatePasswordHash(id, passwordHash) {
  await db.query('UPDATE users SET password_hash = $1, updated_at = now() WHERE id = $2', [
    passwordHash,
    id,
  ]);
}

async function countActiveAdmins() {
  const result = await db.query(
    "SELECT count(*)::int AS total FROM users WHERE role = 'ADMIN' AND active = TRUE AND password_hash <> ''"
  );
  return Number(result.rows[0].total);
}

async function needsAdminSetup(isUsablePasswordHash) {
  const result = await db.query(
    "SELECT password_hash FROM users WHERE role = 'ADMIN' AND active = TRUE"
  );
  return !result.rows.some((row) => isUsablePasswordHash(row.password_hash));
}

module.exports = {
  toPublicUser,
  findById,
  findByNip,
  listAll,
  listByIds,
  listBranchStaff,
  listReviewableTargets,
  createUser,
  updateUser,
  updatePasswordHash,
  countActiveAdmins,
  needsAdminSetup,
};
