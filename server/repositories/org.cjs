const db = require('../db.cjs');

function toArea(row) {
  return { id: Number(row.id), name: row.name };
}

function toBranch(row) {
  return {
    id: Number(row.id),
    area_id: Number(row.area_id),
    name: row.name,
    code: row.code || '',
    area_name: row.area_name || '',
  };
}

async function listAreas() {
  const result = await db.query('SELECT id, name FROM areas ORDER BY name');
  return result.rows.map(toArea);
}

async function listBranches() {
  const result = await db.query(`
    SELECT b.id, b.area_id, b.name, b.code, a.name AS area_name
    FROM branches b JOIN areas a ON a.id = b.area_id
    ORDER BY a.name, b.name
  `);
  return result.rows.map(toBranch);
}

async function createArea(name) {
  const trimmed = String(name || '').trim();
  if (!trimmed) throw new Error('NAMA_WAJIB');
  const result = await db.query(
    'INSERT INTO areas (name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name RETURNING id, name',
    [trimmed]
  );
  return toArea(result.rows[0]);
}

async function updateArea(id, name) {
  const trimmed = String(name || '').trim();
  if (!trimmed) throw new Error('NAMA_WAJIB');
  const result = await db.query('UPDATE areas SET name = $1, updated_at = now() WHERE id = $2 RETURNING id, name', [
    trimmed,
    id,
  ]);
  if (result.rowCount === 0) throw new Error('AREA_TIDAK_DITEMUKAN');
  return toArea(result.rows[0]);
}

async function deleteArea(id) {
  const branches = await db.query('SELECT count(*)::int AS total FROM branches WHERE area_id = $1', [id]);
  if (Number(branches.rows[0].total) > 0) throw new Error('AREA_MASIH_PUNYA_CABANG');
  const result = await db.query('DELETE FROM areas WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) throw new Error('AREA_TIDAK_DITEMUKAN');
}

async function createBranch(input) {
  const name = String(input.name || '').trim();
  const areaId = Number(input.area_id);
  if (!name) throw new Error('NAMA_WAJIB');
  if (!areaId) throw new Error('AREA_WAJIB');
  const result = await db.query(
    `INSERT INTO branches (area_id, name, code)
     VALUES ($1, $2, $3)
     ON CONFLICT (area_id, name) DO UPDATE SET code = EXCLUDED.code
     RETURNING id, area_id, name, code`,
    [areaId, name, String(input.code || '').trim() || null]
  );
  const row = result.rows[0];
  row.area_name = '';
  return toBranch(row);
}

async function updateBranch(id, patch) {
  const fields = [];
  const values = [];
  let index = 1;
  if (patch.name !== undefined) {
    fields.push(`name = $${index++}`);
    values.push(String(patch.name || '').trim());
  }
  if (patch.area_id !== undefined) {
    fields.push(`area_id = $${index++}`);
    values.push(Number(patch.area_id));
  }
  if (patch.code !== undefined) {
    fields.push(`code = $${index++}`);
    values.push(String(patch.code || '').trim() || null);
  }
  if (fields.length === 0) throw new Error('TIDAK_ADA_PERUBAHAN');
  fields.push('updated_at = now()');
  values.push(id);
  const result = await db.query(
    `UPDATE branches SET ${fields.join(', ')} WHERE id = $${index}
     RETURNING id, area_id, name, code`,
    values
  );
  if (result.rowCount === 0) throw new Error('CABANG_TIDAK_DITEMUKAN');
  const row = result.rows[0];
  row.area_name = '';
  return toBranch(row);
}

async function deleteBranch(id) {
  const users = await db.query('SELECT count(*)::int AS total FROM users WHERE branch_id = $1', [id]);
  if (Number(users.rows[0].total) > 0) throw new Error('CABANG_MASIH_PUNYA_USER');
  const result = await db.query('DELETE FROM branches WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) throw new Error('CABANG_TIDAK_DITEMUKAN');
}

module.exports = {
  listAreas,
  listBranches,
  createArea,
  updateArea,
  deleteArea,
  createBranch,
  updateBranch,
  deleteBranch,
};
