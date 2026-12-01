/**
 * Migrasi sekali jalan: Google Sheets -> PostgreSQL.
 *
 * Pemakaian:
 *   node server/scripts/migrateSheetsToPg.cjs <path-export.json> [--reset]
 *   node server/scripts/migrateSheetsToPg.cjs --reset      (baca langsung dari Sheets via env)
 *
 * Jika argumen path diberikan, file JSON berisi objek AppDatabase (hasil
 * GET /api/sheets/read atau backup ADMIN) dibaca. Tanpa path, script memakai
 * server/sheetsApi.readAllSheets() yang membutuhkan kredensial Google.
 */
const fs = require('fs');
const path = require('path');
const config = require('../config.cjs');
const db = require('../db.cjs');

const normalize = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const upper = (value) => normalize(value).toUpperCase();

function roleForUser(user) {
  const level = Number(user.roleLevel ?? user.role_level) || 1;
  if (level >= 3) {
    const jabatan = upper(`${user.jabatan || ''} ${user.nama || ''}`);
    return jabatan.includes('RCEO') ? 'RCEO' : 'ADMIN';
  }
  if (level === 2) return 'BM';
  return 'STAFF';
}

function toDate(value) {
  const text = String(value || '').trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : null;
}

async function loadSource() {
  const args = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
  const file = args[0];
  if (file) {
    const full = path.resolve(process.cwd(), file);
    return JSON.parse(fs.readFileSync(full, 'utf8'));
  }
  const sheetsApi = require('../sheetsApi.cjs');
  return sheetsApi.readAllSheets();
}

async function ensureArea(cache, name) {
  const key = upper(name) || 'LAINNYA';
  if (cache.has(key)) return cache.get(key);
  const result = await db.query(
    `INSERT INTO areas (name) VALUES ($1)
     ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
     RETURNING id`,
    [normalize(name) || 'Lainnya']
  );
  const id = Number(result.rows[0].id);
  cache.set(key, id);
  return id;
}

async function ensureBranch(cache, areaId, name, code) {
  const key = `${areaId}:${upper(name)}`;
  if (cache.has(key)) return cache.get(key);
  const result = await db.query(
    `INSERT INTO branches (area_id, name, code) VALUES ($1, $2, $3)
     ON CONFLICT (area_id, name) DO UPDATE SET code = COALESCE(EXCLUDED.code, branches.code)
     RETURNING id`,
    [areaId, normalize(name) || 'Tanpa Cabang', code ? normalize(code) : null]
  );
  const id = Number(result.rows[0].id);
  cache.set(key, id);
  return id;
}

async function resetData() {
  await db.query(`
    TRUNCATE TABLE supervisory_comments, rencana_kerja_mingguan, rencana_kerja_tahunan,
      prospek_items, plan_realisasi_log, personal_targets, dominant_activities,
      my_hopes, kekuatan_realisasi, users, branches, areas
    RESTART IDENTITY CASCADE
  `);
  console.log('[migrasi] data lama di database dikosongkan (--reset).');
}

async function migrate(source) {
  const areaCache = new Map();
  const branchCache = new Map();
  const uker = Array.isArray(source.uker) ? source.uker : [];

  const ukerById = new Map(
    uker.filter((u) => u.id_outlet).map((u) => [String(u.id_outlet).trim(), u])
  );
  const ukerByName = new Map(
    uker.filter((u) => u.nama_outlet || u.nama_outet).map((u) => [
      upper(u.nama_outlet || u.nama_outet),
      u,
    ])
  );

  function branchInfoFor(user) {
    const byId = user.id_outlet ? ukerById.get(String(user.id_outlet).trim()) : null;
    const byName = ukerByName.get(upper(user.kc_kcp));
    const outlet = byId || byName;
    const branchName = normalize(outlet?.nama_outlet || outlet?.nama_outet || user.kc_kcp);
    const areaName = normalize(outlet?.area_outlet || user.kc_kcp || 'Lainnya');
    return { branchName: branchName || 'Tanpa Cabang', areaName: areaName || 'Lainnya' };
  }

  // ---------------------------------------------------------------- users
  const idMap = new Map();
  const seenNip = new Set();
  const anomalies = [];
  let userCount = 0;

  for (const user of source.users || []) {
    const role = roleForUser(user);
    let nip = normalize(user.nip);
    if (!nip) {
      anomalies.push(`User tanpa NIP dilewati: ${user.nama || '(tanpa nama)'}`);
      continue;
    }
    const baseNip = nip;
    let suffix = 2;
    while (seenNip.has(nip.toLowerCase())) {
      nip = `${baseNip}-${suffix}`;
      suffix += 1;
    }
    if (nip !== baseNip) {
      anomalies.push(`NIP duplikat "${baseNip}" -> disimpan sementara sebagai "${nip}" (${user.nama}). Mohon dikoreksi.`);
    }
    seenNip.add(nip.toLowerCase());

    let branchId = null;
    if (role === 'STAFF' || role === 'BM') {
      const info = branchInfoFor(user);
      const areaId = await ensureArea(areaCache, info.areaName);
      branchId = await ensureBranch(branchCache, areaId, info.branchName, user.id_outlet);
    }

    const passwordHash = config.normalizePasswordHash(user.passwordHash || user.password || '');
    const result = await db.query(
      `INSERT INTO users (nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (nip) DO UPDATE SET
         nama = EXCLUDED.nama, jabatan = EXCLUDED.jabatan, role = EXCLUDED.role,
         branch_id = EXCLUDED.branch_id, semboyan_cabang = EXCLUDED.semboyan_cabang,
         password_hash = CASE WHEN EXCLUDED.password_hash <> '' THEN EXCLUDED.password_hash ELSE users.password_hash END,
         updated_at = now()
       RETURNING id`,
      [
        nip,
        normalize(user.nama) || nip,
        normalize(user.jabatan),
        passwordHash,
        role,
        user.active !== false,
        branchId,
        normalize(user.semboyan_cabang),
      ]
    );
    const newId = Number(result.rows[0].id);
    idMap.set(Number(user.id), newId);
    idMap.set(`nip:${baseNip.toLowerCase()}`, newId);
    userCount += 1;
  }

  const mapEmployee = (oldId) => idMap.get(Number(oldId)) || null;

  // ---------------------------------------------------------------- logbook
  const stats = {};
  const kekuatanIdMap = new Map();
  const insertRows = async (label, rows, handler) => {
    let inserted = 0;
    for (const row of rows) {
      const employeeId = mapEmployee(row.employee_id);
      if (!employeeId) continue;
      const ok = await handler(row, employeeId);
      if (ok) inserted += 1;
    }
    stats[label] = inserted;
  };

  await insertRows('kekuatan_realisasi', source.kekuatanRealisasi || [], async (row, employeeId) => {
    if (!row.master_id) return false;
    const inserted = await db.query(
      `INSERT INTO kekuatan_realisasi (employee_id, master_id, periode_start, periode_finish, target, realisasi)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [
        employeeId,
        Number(row.master_id),
        toDate(row.periode_start) || '2026-01-01',
        toDate(row.periode_finish) || '2026-12-31',
        normalize(row.target),
        normalize(row.realisasi),
      ]
    );
    kekuatanIdMap.set(Number(row.id), Number(inserted.rows[0].id));
    return true;
  });

  await insertRows('my_hopes', source.myHopes || [], async (row, employeeId) => {
    await db.query(
      `INSERT INTO my_hopes (employee_id, judul, isi_harapan) VALUES ($1, $2, $3)`,
      [employeeId, normalize(row.judul), normalize(row.isi_harapan)]
    );
    return true;
  });

  await insertRows('dominant_activities', source.dominantActivities || [], async (row, employeeId) => {
    await db.query(
      `INSERT INTO dominant_activities (employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        employeeId,
        row.nomor_urut ? Number(row.nomor_urut) : null,
        normalize(row.aktivitas),
        toDate(row.periode_start) || '2026-01-01',
        toDate(row.periode_finish) || '2026-12-31',
        normalize(row.realisasi),
      ]
    );
    return true;
  });

  await insertRows('personal_targets', source.personalTargets || [], async (row, employeeId) => {
    await db.query(
      `INSERT INTO personal_targets (employee_id, periode_start, periode_finish, target_personal, review_evaluasi)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        employeeId,
        toDate(row.periode_start) || '2026-01-01',
        toDate(row.periode_finish) || '2026-12-31',
        normalize(row.target_personal),
        normalize(row.review_evaluasi),
      ]
    );
    return true;
  });

  await insertRows('plan_realisasi_log', source.planRealisasiLogs || [], async (row, employeeId) => {
    const tipe = ['HARI', 'MINGGU', 'BULAN'].includes(String(row.tipe_periode))
      ? String(row.tipe_periode)
      : 'MINGGU';
    await db.query(
      `INSERT INTO plan_realisasi_log (employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        employeeId,
        tipe,
        toDate(row.tanggal_periode) || '2026-01-01',
        normalize(row.plan_rencana),
        normalize(row.riil_realisasi),
        normalize(row.konseling),
        normalize(row.komitmen),
      ]
    );
    return true;
  });

  await insertRows('rencana_kerja_tahunan', source.rencanaKerjaTahunan || [], async (row, employeeId) => {
    const result = await db.query(
      `INSERT INTO rencana_kerja_tahunan (employee_id, tahun, nomor_urut, program, keterangan)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [
        employeeId,
        Number(row.tahun) || 2026,
        Number(row.nomor_urut) || 1,
        normalize(row.program) || 'Program',
        normalize(row.keterangan),
      ]
    );
    const rencanaId = Number(result.rows[0].id);
    const grid = row.grid && typeof row.grid === 'object' ? row.grid : {};
    for (const key of Object.keys(grid)) {
      if (!grid[key]) continue;
      const [bulan, minggu, kode] = key.split('-');
      if (!bulan || !minggu || !kode) continue;
      await db.query(
        `INSERT INTO rencana_kerja_mingguan (rencana_kerja_id, bulan, minggu, kode, checked)
         VALUES ($1, $2, $3, $4, TRUE)
         ON CONFLICT (rencana_kerja_id, bulan, minggu, kode) DO NOTHING`,
        [rencanaId, Number(bulan), Number(minggu), kode]
      );
    }
    return true;
  });

  const userNameToId = new Map();
  for (const [key, value] of idMap.entries()) {
    if (typeof key === 'number') continue;
    userNameToId.set(key, value);
  }
  const userNames = new Map();
  for (const user of source.users || []) {
    const mapped = mapEmployee(user.id);
    if (mapped && user.nama) userNames.set(upper(user.nama), mapped);
  }

  await insertRows('prospek_items', source.prospekItems || [], async (row, employeeId) => {
    const picId = row.marketing_pic ? userNames.get(upper(row.marketing_pic)) || null : null;
    await db.query(
      `INSERT INTO prospek_items
         (employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person,
          no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name,
          tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)`,
      [
        employeeId,
        row.kategori,
        normalize(row.nama) || 'Tanpa Nama',
        row.jumlah === undefined || row.jumlah === null || row.jumlah === '' ? null : Number(row.jumlah),
        normalize(row.alamat),
        row.wilayah ? normalize(row.wilayah) : null,
        normalize(row.kota),
        row.kontak_person ? normalize(row.kontak_person) : null,
        normalize(row.no_hp_kantor),
        row.no_fax ? normalize(row.no_fax) : null,
        normalize(row.alamat_email),
        row.potensi ? normalize(row.potensi) : null,
        picId,
        normalize(row.marketing_pic),
        toDate(row.tanggal_kunjungan),
        normalize(row.keterangan_kunjungan),
        normalize(row.monitoring_rutin),
        normalize(row.keterangan_umum),
      ]
    );
    return true;
  });

  // Tanggapan lama -> supervisory_comments (section KEKUATAN).
  // Baris tanggapan tidak punya employee_id; pemilik diturunkan dari record realisasi.
  let tanggapanInserted = 0;
  for (const row of source.kekuatanTanggapan || []) {
    const reviewerId = mapEmployee(row.responder_id);
    const newRecordId = kekuatanIdMap.get(Number(row.kekuatan_realisasi_id));
    if (!reviewerId || !newRecordId) continue;
    const record = await db.query('SELECT employee_id FROM kekuatan_realisasi WHERE id = $1', [
      newRecordId,
    ]);
    if (record.rowCount === 0) continue;
    const employeeId = Number(record.rows[0].employee_id);
    await db.query(
      `INSERT INTO supervisory_comments (employee_id, reviewer_id, section, record_id, body, created_at)
       VALUES ($1, $2, 'KEKUATAN', $3, $4, COALESCE($5::timestamptz, now()))`,
      [employeeId, reviewerId, newRecordId, normalize(row.isi), row.created_at || null]
    );
    tanggapanInserted += 1;
  }
  stats.kekuatan_tanggapan = tanggapanInserted;

  return { userCount, stats, anomalies };
}

async function main() {
  const reset = process.argv.includes('--reset');
  console.log('[migrasi] membaca sumber data…');
  const source = await loadSource();
  if (reset) await resetData();
  const result = await migrate(source);

  console.log('\n[migrasi] selesai.');
  console.log(`  users                : ${result.userCount}`);
  Object.entries(result.stats).forEach(([table, count]) => {
    console.log(`  ${table.padEnd(20)}: ${count}`);
  });
  if (result.anomalies.length > 0) {
    console.log('\n[migrasi] anomali yang perlu diperiksa:');
    result.anomalies.forEach((line) => console.log(`  - ${line}`));
  }
}

if (require.main === module) {
  main()
    .catch((error) => {
      console.error('[migrasi] gagal:', error.message);
      process.exitCode = 1;
    })
    .finally(() => db.closePool());
}

module.exports = { migrate };
