const db = require('../db.cjs');

function num(value) {
  return value === null || value === undefined ? null : Number(value);
}

function str(value) {
  return value === null || value === undefined ? '' : String(value);
}

function requireText(value, code) {
  const text = String(value ?? '').trim();
  if (!text) throw new Error(code);
  return text;
}

function requireDate(value, code) {
  const text = String(value ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) throw new Error(code);
  return text;
}

/** ids === null berarti tanpa filter (RCEO). */
function scopeWhere(ids, params, column = 'employee_id') {
  if (ids === null) return '';
  if (!Array.isArray(ids) || ids.length === 0) return 'WHERE FALSE';
  params.push(ids);
  return `WHERE ${column} = ANY($${params.length}::bigint[])`;
}

// ---------------------------------------------------------------- master
async function listMaster() {
  const result = await db.query(
    'SELECT id, kategori, nomor_urut, deskripsi, memiliki_target FROM kekuatan_master ORDER BY kategori, nomor_urut'
  );
  return result.rows.map((row) => ({
    id: Number(row.id),
    kategori: row.kategori,
    nomor_urut: Number(row.nomor_urut),
    deskripsi: row.deskripsi,
    memiliki_target: Boolean(row.memiliki_target),
  }));
}

// ---------------------------------------------------------------- kekuatan
function mapKekuatan(row) {
  return {
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    master_id: Number(row.master_id),
    periode_start: row.periode_start,
    periode_finish: row.periode_finish,
    target: str(row.target),
    realisasi: str(row.realisasi),
  };
}

async function listKekuatan(ids) {
  const params = [];
  const where = scopeWhere(ids, params);
  const result = await db.query(
    `SELECT id, employee_id, master_id,
            to_char(periode_start, 'YYYY-MM-DD') AS periode_start,
            to_char(periode_finish, 'YYYY-MM-DD') AS periode_finish,
            target, realisasi
     FROM kekuatan_realisasi ${where}
     ORDER BY periode_start, id`,
    params
  );
  return result.rows.map(mapKekuatan);
}

async function createKekuatan(user, input) {
  const masterId = Number(input.master_id);
  if (!masterId) throw new Error('MASTER_WAJIB');
  const result = await db.query(
    `INSERT INTO kekuatan_realisasi
       (employee_id, master_id, periode_start, periode_finish, target, realisasi)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, employee_id, master_id,
       to_char(periode_start, 'YYYY-MM-DD') AS periode_start,
       to_char(periode_finish, 'YYYY-MM-DD') AS periode_finish, target, realisasi`,
    [
      user.id,
      masterId,
      requireDate(input.periode_start, 'PERIODE_WAJIB'),
      requireDate(input.periode_finish, 'PERIODE_WAJIB'),
      str(input.target),
      str(input.realisasi),
    ]
  );
  return mapKekuatan(result.rows[0]);
}

async function deleteOwn(table, id, userId) {
  const result = await db.query(
    `DELETE FROM ${table} WHERE id = $1 AND employee_id = $2 RETURNING id`,
    [id, userId]
  );
  if (result.rowCount === 0) throw new Error('CATATAN_TIDAK_DITEMUKAN');
}

const deleteKekuatan = (user, id) => deleteOwn('kekuatan_realisasi', id, user.id);

// ---------------------------------------------------------------- my hopes
function mapHope(row) {
  return {
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    judul: str(row.judul),
    isi_harapan: str(row.isi_harapan),
    created_at: row.created_at,
  };
}

async function listMyHopes(ids) {
  const params = [];
  const where = scopeWhere(ids, params);
  const result = await db.query(
    `SELECT id, employee_id, judul, isi_harapan, to_char(created_at, 'YYYY-MM-DD') AS created_at
     FROM my_hopes ${where} ORDER BY id`,
    params
  );
  return result.rows.map(mapHope);
}

async function createMyHope(user, input) {
  const result = await db.query(
    `INSERT INTO my_hopes (employee_id, judul, isi_harapan)
     VALUES ($1, $2, $3)
     RETURNING id, employee_id, judul, isi_harapan, to_char(created_at, 'YYYY-MM-DD') AS created_at`,
    [user.id, str(input.judul), requireText(input.isi_harapan, 'ISI_WAJIB')]
  );
  return mapHope(result.rows[0]);
}

const deleteMyHope = (user, id) => deleteOwn('my_hopes', id, user.id);

// ---------------------------------------------------------------- dominant
function mapDominant(row) {
  return {
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    nomor_urut: Number(row.nomor_urut || 0),
    aktivitas: str(row.aktivitas),
    periode_start: row.periode_start,
    periode_finish: row.periode_finish,
    realisasi: str(row.realisasi),
  };
}

async function listDominant(ids) {
  const params = [];
  const where = scopeWhere(ids, params);
  const result = await db.query(
    `SELECT id, employee_id, nomor_urut, aktivitas,
            to_char(periode_start, 'YYYY-MM-DD') AS periode_start,
            to_char(periode_finish, 'YYYY-MM-DD') AS periode_finish, realisasi
     FROM dominant_activities ${where} ORDER BY periode_start, id`,
    params
  );
  return result.rows.map(mapDominant);
}

async function createDominant(user, input) {
  const result = await db.query(
    `INSERT INTO dominant_activities
       (employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi)
     VALUES ($1,
       (SELECT COALESCE(MAX(nomor_urut), 0) + 1 FROM dominant_activities WHERE employee_id = $1),
       $2, $3, $4, $5)
     RETURNING id, employee_id, nomor_urut, aktivitas,
       to_char(periode_start, 'YYYY-MM-DD') AS periode_start,
       to_char(periode_finish, 'YYYY-MM-DD') AS periode_finish, realisasi`,
    [
      user.id,
      requireText(input.aktivitas, 'AKTIVITAS_WAJIB'),
      requireDate(input.periode_start, 'PERIODE_WAJIB'),
      requireDate(input.periode_finish, 'PERIODE_WAJIB'),
      str(input.realisasi),
    ]
  );
  return mapDominant(result.rows[0]);
}

const deleteDominant = (user, id) => deleteOwn('dominant_activities', id, user.id);

// ---------------------------------------------------------------- personal targets
function mapTarget(row) {
  return {
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    periode_start: row.periode_start,
    periode_finish: row.periode_finish,
    target_personal: str(row.target_personal),
    review_evaluasi: str(row.review_evaluasi),
  };
}

async function listPersonalTargets(ids) {
  const params = [];
  const where = scopeWhere(ids, params);
  const result = await db.query(
    `SELECT id, employee_id, to_char(periode_start, 'YYYY-MM-DD') AS periode_start,
            to_char(periode_finish, 'YYYY-MM-DD') AS periode_finish,
            target_personal, review_evaluasi
     FROM personal_targets ${where} ORDER BY periode_start, id`,
    params
  );
  return result.rows.map(mapTarget);
}

async function createPersonalTarget(user, input) {
  const result = await db.query(
    `INSERT INTO personal_targets
       (employee_id, periode_start, periode_finish, target_personal, review_evaluasi)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, employee_id, to_char(periode_start, 'YYYY-MM-DD') AS periode_start,
       to_char(periode_finish, 'YYYY-MM-DD') AS periode_finish, target_personal, review_evaluasi`,
    [
      user.id,
      requireDate(input.periode_start, 'PERIODE_WAJIB'),
      requireDate(input.periode_finish, 'PERIODE_WAJIB'),
      requireText(input.target_personal, 'TARGET_WAJIB'),
      str(input.review_evaluasi),
    ]
  );
  return mapTarget(result.rows[0]);
}

const deletePersonalTarget = (user, id) => deleteOwn('personal_targets', id, user.id);

// ---------------------------------------------------------------- plan & riil
function mapPlan(row) {
  return {
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    tipe_periode: row.tipe_periode,
    tanggal_periode: row.tanggal_periode,
    plan_rencana: str(row.plan_rencana),
    riil_realisasi: str(row.riil_realisasi),
    konseling: str(row.konseling),
    komitmen: str(row.komitmen),
  };
}

async function listPlanRiil(ids) {
  const params = [];
  const where = scopeWhere(ids, params);
  const result = await db.query(
    `SELECT id, employee_id, tipe_periode,
            to_char(tanggal_periode, 'YYYY-MM-DD') AS tanggal_periode,
            plan_rencana, riil_realisasi, konseling, komitmen
     FROM plan_realisasi_log ${where} ORDER BY tanggal_periode DESC, id DESC`,
    params
  );
  return result.rows.map(mapPlan);
}

async function createPlanRiil(user, input) {
  const tipe = String(input.tipe_periode || '').toUpperCase();
  if (!['HARI', 'MINGGU', 'BULAN'].includes(tipe)) throw new Error('TIPE_PERIODE_TIDAK_VALID');
  const result = await db.query(
    `INSERT INTO plan_realisasi_log
       (employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, employee_id, tipe_periode,
       to_char(tanggal_periode, 'YYYY-MM-DD') AS tanggal_periode,
       plan_rencana, riil_realisasi, konseling, komitmen`,
    [
      user.id,
      tipe,
      requireDate(input.tanggal_periode, 'TANGGAL_WAJIB'),
      str(input.plan_rencana),
      str(input.riil_realisasi),
      str(input.konseling),
      str(input.komitmen),
    ]
  );
  return mapPlan(result.rows[0]);
}

const deletePlanRiil = (user, id) => deleteOwn('plan_realisasi_log', id, user.id);

// ---------------------------------------------------------------- rencana kerja
async function listRencanaKerja(ids) {
  const params = [];
  const where = scopeWhere(ids, params);
  const headers = await db.query(
    `SELECT id, employee_id, tahun, nomor_urut, program, keterangan
     FROM rencana_kerja_tahunan ${where} ORDER BY tahun, nomor_urut, id`,
    params
  );

  const rows = headers.rows;
  const gridByRow = new Map();
  if (rows.length > 0) {
    const idsList = rows.map((row) => Number(row.id));
    const grid = await db.query(
      `SELECT rencana_kerja_id, bulan, minggu, kode
       FROM rencana_kerja_mingguan
       WHERE checked = TRUE AND rencana_kerja_id = ANY($1::bigint[])`,
      [idsList]
    );
    grid.rows.forEach((cell) => {
      const key = Number(cell.rencana_kerja_id);
      const map = gridByRow.get(key) || {};
      map[`${cell.bulan}-${cell.minggu}-${cell.kode}`] = true;
      gridByRow.set(key, map);
    });
  }

  return rows.map((row) => ({
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    tahun: Number(row.tahun),
    nomor_urut: Number(row.nomor_urut),
    program: str(row.program),
    keterangan: str(row.keterangan),
    grid: gridByRow.get(Number(row.id)) || {},
  }));
}

async function createRencanaKerja(user, input) {
  const tahun = Number(input.tahun);
  if (!Number.isFinite(tahun)) throw new Error('TAHUN_WAJIB');
  const result = await db.query(
    `INSERT INTO rencana_kerja_tahunan (employee_id, tahun, nomor_urut, program, keterangan)
     VALUES ($1, $2,
       (SELECT COALESCE(MAX(nomor_urut), 0) + 1 FROM rencana_kerja_tahunan WHERE employee_id = $1 AND tahun = $2),
       $3, $4)
     RETURNING id, employee_id, tahun, nomor_urut, program, keterangan`,
    [user.id, tahun, requireText(input.program, 'PROGRAM_WAJIB'), str(input.keterangan)]
  );
  const row = result.rows[0];
  return {
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    tahun: Number(row.tahun),
    nomor_urut: Number(row.nomor_urut),
    program: str(row.program),
    keterangan: str(row.keterangan),
    grid: {},
  };
}

const deleteRencanaKerja = (user, id) => deleteOwn('rencana_kerja_tahunan', id, user.id);

async function setRencanaGrid(user, id, input) {
  const bulan = Number(input.bulan);
  const minggu = Number(input.minggu);
  const kode = String(input.kode || '').toUpperCase();
  if (!(bulan >= 1 && bulan <= 12) || !(minggu >= 1 && minggu <= 4) || !['P', 'R'].includes(kode)) {
    throw new Error('SEL_TIDAK_VALID');
  }
  const owner = await db.query(
    'SELECT id FROM rencana_kerja_tahunan WHERE id = $1 AND employee_id = $2',
    [id, user.id]
  );
  if (owner.rowCount === 0) throw new Error('CATATAN_TIDAK_DITEMUKAN');

  const checked = Boolean(input.checked);
  await db.query(
    `INSERT INTO rencana_kerja_mingguan (rencana_kerja_id, bulan, minggu, kode, checked)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (rencana_kerja_id, bulan, minggu, kode)
     DO UPDATE SET checked = EXCLUDED.checked`,
    [id, bulan, minggu, kode, checked]
  );
  return { id: Number(id), bulan, minggu, kode, checked };
}

// ---------------------------------------------------------------- prospek
function mapProspek(row) {
  return {
    id: Number(row.id),
    employee_id: Number(row.employee_id),
    kategori: row.kategori,
    nama: str(row.nama),
    jumlah: row.jumlah === null || row.jumlah === undefined ? undefined : Number(row.jumlah),
    alamat: str(row.alamat),
    wilayah: row.wilayah === null || row.wilayah === undefined ? undefined : str(row.wilayah),
    kota: str(row.kota),
    kontak_person:
      row.kontak_person === null || row.kontak_person === undefined
        ? undefined
        : str(row.kontak_person),
    no_hp_kantor: str(row.no_hp_kantor),
    no_fax: row.no_fax === null || row.no_fax === undefined ? undefined : str(row.no_fax),
    alamat_email: str(row.alamat_email),
    potensi: row.potensi === null || row.potensi === undefined ? undefined : str(row.potensi),
    marketing_pic: str(row.pic_name || row.marketing_pic_name),
    tanggal_kunjungan: row.tanggal_kunjungan,
    keterangan_kunjungan: str(row.keterangan_kunjungan),
    monitoring_rutin: str(row.monitoring_rutin),
    keterangan_umum: str(row.keterangan_umum),
  };
}

async function listProspek(ids) {
  const params = [];
  let where = '';
  if (ids !== null) {
    if (!Array.isArray(ids) || ids.length === 0) return [];
    params.push(ids);
    where = `WHERE p.employee_id = ANY($1::bigint[])`;
  }
  const result = await db.query(
    `SELECT p.id, p.employee_id, p.kategori, p.nama, p.jumlah, p.alamat, p.wilayah, p.kota,
            p.kontak_person, p.no_hp_kantor, p.no_fax, p.alamat_email, p.potensi,
            p.marketing_pic_name, p.keterangan_kunjungan, p.monitoring_rutin, p.keterangan_umum,
            to_char(p.tanggal_kunjungan, 'YYYY-MM-DD') AS tanggal_kunjungan,
            u.nama AS pic_name
     FROM prospek_items p
     LEFT JOIN users u ON u.id = p.marketing_pic_user_id
     ${where}
     ORDER BY p.id`,
    params
  );
  return result.rows.map(mapProspek);
}

async function createProspek(user, input) {
  const kategori = String(input.kategori || '').trim();
  const allowed = [
    'perorangan', 'gedung', 'instansi', 'koperasi', 'masjid',
    'perumahan', 'perusahaan', 'pusat_bisnis', 'sekolah',
  ];
  if (!allowed.includes(kategori)) throw new Error('KATEGORI_TIDAK_VALID');
  const jumlah =
    input.jumlah === undefined || input.jumlah === null || input.jumlah === ''
      ? null
      : Number(input.jumlah);
  const result = await db.query(
    `INSERT INTO prospek_items
       (employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person,
        no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name,
        tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $1, $13, $14, $15, $16, $17)
     RETURNING id`,
    [
      user.id,
      kategori,
      requireText(input.nama, 'NAMA_WAJIB'),
      Number.isFinite(jumlah) ? jumlah : null,
      str(input.alamat),
      input.wilayah ? str(input.wilayah) : null,
      str(input.kota),
      input.kontak_person ? str(input.kontak_person) : null,
      str(input.no_hp_kantor),
      input.no_fax ? str(input.no_fax) : null,
      str(input.alamat_email),
      input.potensi ? str(input.potensi) : null,
      user.nama,
      input.tanggal_kunjungan ? requireDate(input.tanggal_kunjungan, 'TANGGAL_WAJIB') : null,
      str(input.keterangan_kunjungan),
      str(input.monitoring_rutin),
      str(input.keterangan_umum),
    ]
  );
  const rows = await listProspek([user.id]);
  return rows.find((row) => row.id === Number(result.rows[0].id)) || null;
}

const deleteProspek = (user, id) => deleteOwn('prospek_items', id, user.id);

// ---------------------------------------------------------------- profile
async function updateProfile(userId, patch) {
  const fields = [];
  const values = [];
  let index = 1;
  if (patch.nama !== undefined) {
    fields.push(`nama = $${index++}`);
    values.push(requireText(patch.nama, 'NAMA_WAJIB'));
  }
  if (patch.jabatan !== undefined) {
    fields.push(`jabatan = $${index++}`);
    values.push(str(patch.jabatan));
  }
  if (patch.semboyan_cabang !== undefined) {
    fields.push(`semboyan_cabang = $${index++}`);
    values.push(str(patch.semboyan_cabang));
  }
  if (fields.length === 0) throw new Error('TIDAK_ADA_PERUBAHAN');
  fields.push('updated_at = now()');
  values.push(userId);
  await db.query(`UPDATE users SET ${fields.join(', ')} WHERE id = $${index}`, values);
}

module.exports = {
  listMaster,
  listKekuatan,
  createKekuatan,
  deleteKekuatan,
  listMyHopes,
  createMyHope,
  deleteMyHope,
  listDominant,
  createDominant,
  deleteDominant,
  listPersonalTargets,
  createPersonalTarget,
  deletePersonalTarget,
  listPlanRiil,
  createPlanRiil,
  deletePlanRiil,
  listRencanaKerja,
  createRencanaKerja,
  deleteRencanaKerja,
  setRencanaGrid,
  listProspek,
  createProspek,
  deleteProspek,
  updateProfile,
  num,
};
