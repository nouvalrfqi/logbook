const crypto = require('crypto');
const {
  getServiceAccount,
  getSpreadsheetId,
  isUsablePasswordHash,
  normalizePasswordHash,
} = require('./config.cjs');
const { filterNewTanggapan } = require('./tanggapanSync.cjs');

let cachedToken = null;
let tokenExpiry = 0;

function base64url(str) {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && tokenExpiry > now + 60) {
    return cachedToken;
  }

  const sa = getServiceAccount();
  const header = { alg: 'RS256', typ: 'JWT' };
  const claimSet = {
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: sa.token_uri,
    exp: now + 3600,
    iat: now
  };

  const encodedHeader = base64url(JSON.stringify(header));
  const encodedClaim = base64url(JSON.stringify(claimSet));
  const signatureInput = `${encodedHeader}.${encodedClaim}`;

  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signatureInput);
  const signature = signer.sign(sa.private_key, 'base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const jwt = `${signatureInput}.${signature}`;

  const res = await fetch(sa.token_uri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt
    })
  });

  const data = await res.json();
  if (!res.ok) {
    console.error('[logbook] Google OAuth ditolak:', data.error_description || JSON.stringify(data));
    throw new Error('Gagal mendapatkan token Google OAuth.');
  }

  cachedToken = data.access_token;
  tokenExpiry = now + (data.expires_in || 3600);
  return cachedToken;
}

/**
 * Panggil Google Sheets API v4
 */
async function sheetsApiCall(pathUrl, options = {}) {
  const token = await getAccessToken();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${getSpreadsheetId()}${pathUrl}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  const data = await res.json();
  if (!res.ok) {
    console.error('[logbook] Google Sheets API ditolak:', data.error ? data.error.message : JSON.stringify(data));
    throw new Error('Google Sheets API menolak permintaan.');
  }
  return data;
}

/**
 * Uji koneksi ke Google Sheets
 */
async function testConnection() {
  const sa = getServiceAccount();
  const info = await sheetsApiCall('');
  return {
    status: 'ok',
    message: 'Google Sheets API v4 terhubung real-time',
    clientEmail: sa.client_email,
    spreadsheetTitle: info.properties.title,
    sheetsCount: info.sheets.length,
    timestamp: new Date().toISOString()
  };
}

/**
 * Baca seluruh data tabel dari Google Sheets API
 */
async function readAllSheets() {
  const meta = await sheetsApiCall('?fields=sheets.properties.title');
  const sheetTitles = meta.sheets.map(s => s.properties.title);

  const rangesQuery = sheetTitles.map(t => `ranges=${encodeURIComponent(t + '!A1:Z500')}`).join('&');
  const batchData = await sheetsApiCall(`/values:batchGet?${rangesQuery}`);

  const tableMap = {};
  batchData.valueRanges.forEach((vr) => {
    const titleMatch = vr.range.match(/^'?([^'!]+)'?!/);
    const title = titleMatch ? titleMatch[1] : '';
    const values = vr.values || [];
    if (values.length > 0) {
      const headers = values[0].map(h => String(h).trim());
      const rows = values.slice(1).map(row => {
        const obj = { _raw: row };
        headers.forEach((h, idx) => {
          if (h) obj[h] = row[idx] !== undefined ? row[idx] : '';
        });
        return obj;
      });
      tableMap[title] = rows;
    } else {
      tableMap[title] = [];
    }
  });

  return parseDatabaseFromTables(tableMap);
}

function parseUserRow(r, i) {
  const rawLvl = r.role_level !== undefined && r.role_level !== ''
    ? r.role_level
    : (r.roleLevel !== undefined && r.roleLevel !== ''
      ? r.roleLevel
      : (r._raw && r._raw[8] !== undefined ? r._raw[8] : 1));
  const lvl = Number(rawLvl) || 1;
  const raw = Array.isArray(r._raw) ? r._raw : [];

  return {
    id: Number(r.id || raw[0] || i + 1),
    nip: String(r.nip || raw[2] || ''),
    nama: String(r.nama || raw[1] || ''),
    jabatan: String(r.jabatan || raw[3] || ''),
    id_outlet: String(r.id_outlet || r.idOutlet || r.ID_OUTLET || raw[4] || '').trim(),
    kc_kcp: String(r.kc_kcp || r.kcKcp || r.KC_KCP || raw[5] || '').trim(),
    semboyan_cabang: String(r.semboyan_cabang || r.semboyanCabang || raw[6] || '').trim(),
    // contoh: created_at raw[7], updated_at raw[8] (tidak dipakai di model)
    roleLevel: lvl,
    roleLabel: lvl === 3 ? 'Admin Regional (Level 3)' : lvl === 2 ? 'Supervisor / KC-KCP (Level 2)' : 'Pegawai (Level 1)',
    active: String(r.active !== undefined ? r.active : (raw[9] !== undefined ? raw[9] : 'true')).toLowerCase() !== 'false',
    passwordHash: normalizePasswordHash(
      r.passwordHash || r.password || raw[11]
    ),
  };
}

function recordFromRow(headers, row) {
  const record = { _raw: row };
  headers.forEach((header, index) => {
    if (header) record[header] = row[index] !== undefined ? row[index] : '';
  });
  return record;
}

function rowsToObjects(values) {
  if (!values || values.length === 0) return [];
  const headers = values[0].map((h) => String(h).trim());
  return values.slice(1).map((row) => recordFromRow(headers, row));
}

function parseDatabaseFromTables(tables) {
  const db = {
    users: [],
    uker: [],
    kekuatanMaster: [],
    kekuatanRealisasi: [],
    kekuatanTanggapan: [],
    myHopes: [],
    dominantActivities: [],
    personalTargets: [],
    planRealisasiLogs: [],
    rencanaKerjaTahunan: [],
    prospekItems: []
  };

  if (tables['employees']) {
    db.users = tables['employees'].map(parseUserRow);
  }

  const ukerRaw = tables['uker'] || tables['Uker'] || tables['UKER'];
  if (ukerRaw && Array.isArray(ukerRaw)) {
    db.uker = ukerRaw
      .map((r) => ({
        id_outlet: String(r.id_outlet ?? r.ID_OUTLET ?? r.idOutlet ?? r._raw?.[0] ?? '').trim(),
        nama_outlet: String(
          r.nama_outlet
          ?? r.nama_outet
          ?? r.NAMA_OUTLET
          ?? r.NAMA_OUTET
          ?? r.namaOutlet
          ?? r._raw?.[1]
          ?? ''
        ).trim(),
        area_outlet: String(r.area_outlet ?? r.AREA_OUTLET ?? r.areaOutlet ?? r._raw?.[2] ?? '').trim(),
      }))
      .filter((u) => u.id_outlet || u.nama_outlet);
  }

  if (tables['kekuatan_master']) {
    db.kekuatanMaster = tables['kekuatan_master'].map((r, i) => ({
      id: Number(r.id || i + 1),
      kategori: String(r.kategori || 'HATI'),
      nomor_urut: Number(r.nomor_urut || i + 1),
      deskripsi: String(r.deskripsi || ''),
      memiliki_target: Boolean(String(r.memiliki_target).toLowerCase() === 'true')
    }));
  }

  if (tables['kekuatan_realisasi']) {
    db.kekuatanRealisasi = tables['kekuatan_realisasi'].map((r, i) => ({
      id: Number(r.id || i + 1),
      employee_id: Number(r.employee_id || 1),
      master_id: Number(r.master_id || 1),
      periode_start: String(r.periode_start || ''),
      periode_finish: String(r.periode_finish || ''),
      target: String(r.target || ''),
      realisasi: String(r.realisasi || '')
    }));
  }

  if (tables['kekuatan_tanggapan']) {
    db.kekuatanTanggapan = tables['kekuatan_tanggapan']
      .map((r, i) => ({
        id: Number(r.id || i + 1),
        kekuatan_realisasi_id: Number(r.kekuatan_realisasi_id || 0),
        responder_id: Number(r.responder_id || 0),
        isi: String(r.isi || ''),
        created_at: String(r.created_at || '')
      }))
      .filter((item) => item.kekuatan_realisasi_id > 0);
  }

  if (tables['my_hopes']) {
    db.myHopes = tables['my_hopes'].map((r, i) => ({
      id: Number(r.id || i + 1),
      employee_id: Number(r.employee_id || 1),
      judul: String(r.judul || ''),
      isi_harapan: String(r.isi_harapan || ''),
      created_at: String(r.created_at || '')
    }));
  }

  if (tables['dominant_activities']) {
    db.dominantActivities = tables['dominant_activities'].map((r, i) => ({
      id: Number(r.id || i + 1),
      employee_id: Number(r.employee_id || 1),
      nomor_urut: Number(r.nomor_urut || i + 1),
      aktivitas: String(r.aktivitas || ''),
      periode_start: String(r.periode_start || ''),
      periode_finish: String(r.periode_finish || ''),
      realisasi: String(r.realisasi || '')
    }));
  }

  if (tables['personal_targets']) {
    db.personalTargets = tables['personal_targets'].map((r, i) => ({
      id: Number(r.id || i + 1),
      employee_id: Number(r.employee_id || 1),
      periode_start: String(r.periode_start || ''),
      periode_finish: String(r.periode_finish || ''),
      target_personal: String(r.target_personal || ''),
      review_evaluasi: String(r.review_evaluasi || '')
    }));
  }

  if (tables['plan_realisasi_log']) {
    db.planRealisasiLogs = tables['plan_realisasi_log'].map((r, i) => ({
      id: Number(r.id || i + 1),
      employee_id: Number(r.employee_id || 1),
      tipe_periode: String(r.tipe_periode || 'MINGGU'),
      tanggal_periode: String(r.tanggal_periode || ''),
      plan_rencana: String(r.plan_rencana || ''),
      riil_realisasi: String(r.riil_realisasi || ''),
      konseling: String(r.konseling || ''),
      komitmen: String(r.komitmen || '')
    }));
  }

  if (tables['rencana_kerja_tahunan']) {
    db.rencanaKerjaTahunan = tables['rencana_kerja_tahunan'].map((r, i) => ({
      id: Number(r.id || i + 1),
      employee_id: Number(r.employee_id || 1),
      tahun: Number(r.tahun || 2026),
      nomor_urut: Number(r.nomor_urut || i + 1),
      program: String(r.program || ''),
      keterangan: String(r.keterangan || ''),
      grid: {}
    }));
  }

  // 9 Daftar Prospek
  const prospekCats = [
    { table: 'daftar_perorangan', key: 'perorangan' },
    { table: 'daftar_gedung', key: 'gedung' },
    { table: 'daftar_instansi', key: 'instansi' },
    { table: 'daftar_koperasi', key: 'koperasi' },
    { table: 'daftar_masjid', key: 'masjid' },
    { table: 'daftar_perumahan', key: 'perumahan' },
    { table: 'daftar_perusahaan', key: 'perusahaan' },
    { table: 'daftar_pusat_bisnis', key: 'pusat_bisnis' },
    { table: 'daftar_sekolah', key: 'sekolah' }
  ];

  prospekCats.forEach(p => {
    if (tables[p.table]) {
      tables[p.table].forEach((r, idx) => {
        db.prospekItems.push({
          id: Number(r.id || Date.now() + idx),
          employee_id: Number(r.employee_id || 1),
          kategori: p.key,
          nama: String(r.nama_perorangan || r.nama_gedung || r.nama_instansi_pemerintah || r.nama_koperasi || r.nama_masjid || r.nama_perumahan || r.nama_perusahaan || r.nama_pusat_bisnis || r.nama_sekolah || r.nama || ''),
          jumlah: r.jumlah_perusahaan || r.jumlah_pegawai || r.jumlah_anggota || r.jumlah_jamaah || r.jumlah_rumah || r.jumlah_karyawan || r.jumlah_siswa ? Number(r.jumlah_perusahaan || r.jumlah_pegawai || r.jumlah_anggota || r.jumlah_jamaah || r.jumlah_rumah || r.jumlah_karyawan || r.jumlah_siswa) : undefined,
          alamat: String(r.alamat || ''),
          wilayah: r.wilayah ? String(r.wilayah) : undefined,
          kota: String(r.kota || ''),
          kontak_person: r.kontak_person ? String(r.kontak_person) : undefined,
          no_hp_kantor: String(r.no_hp_kantor || r.no_hp_kantor_rumah || ''),
          no_fax: r.no_fax ? String(r.no_fax) : undefined,
          alamat_email: String(r.alamat_email || ''),
          potensi: String(r.potensi_produk || r.potensi_bisnis || r.potensi || ''),
          marketing_pic: String(r.marketing_pic || ''),
          tanggal_kunjungan: String(r.tanggal_kunjungan || ''),
          keterangan_kunjungan: String(r.keterangan_kunjungan || ''),
          monitoring_rutin: String(r.monitoring_rutin || ''),
          keterangan_umum: String(r.keterangan_umum || '')
        });
      });
    }
  });

  return db;
}

/** Hash/plaintext tidak pernah dikirim ke klien, termasuk di `_raw`. */
function toPublicUser(user) {
  if (!user) return null;
  const publicUser = {};
  Object.keys(user).forEach((key) => {
    if (key !== 'passwordHash' && key !== 'password' && key !== '_raw') {
      publicUser[key] = user[key];
    }
  });
  publicUser.passwordHash = '';
  return publicUser;
}

/** Baca data user kanonik langsung dari sheet employees. */
async function readEmployees() {
  const meta = await sheetsApiCall('?fields=sheets.properties.title');
  const hasSheet = meta.sheets.some((sheet) => sheet.properties.title === 'employees');
  if (!hasSheet) return [];

  const read = await sheetsApiCall('/values/employees!A1:L1000');
  return rowsToObjects(read.values)
    .map(parseUserRow)
    .filter((user) => user.nip !== '');
}

async function findUserByNip(nip) {
  const normalized = String(nip || '').trim().toLowerCase();
  if (!normalized) return null;
  const users = await readEmployees();
  return users.find((user) => user.nip.trim().toLowerCase() === normalized) || null;
}

/** Return true while no active Level 3 account has a usable password hash. */
async function needsAdminSetup() {
  const users = await readEmployees();
  return !users.some(
    (user) => user.roleLevel === 3 && user.active && isUsablePasswordHash(user.passwordHash)
  );
}

function nextNumericId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

/** Buat user baru. Hanya dipanggil dari endpoint Level 3 / setup. */
async function createUserRecord(user, passwordHash) {
  if (!isUsablePasswordHash(passwordHash)) {
    throw new Error('PASSWORD_HASH_TIDAK_VALID');
  }

  const existing = await readEmployees();
  const nip = String(user.nip || '').trim();
  if (!nip) throw new Error('NIP_TIDAK_VALID');
  if (existing.some((item) => item.nip.trim().toLowerCase() === nip.toLowerCase())) {
    throw new Error('NIP_SUDAH_ADA');
  }

  const id = Number(user.id) || nextNumericId(existing);
  const now = new Date().toISOString();
  const row = [
    id,
    String(user.nama || '').trim(),
    nip,
    String(user.jabatan || '').trim(),
    String(user.id_outlet || '').trim(),
    String(user.kc_kcp || '').trim(),
    String(user.semboyan_cabang || '').trim(),
    now,
    now,
    Number(user.roleLevel) || 1,
    user.active !== false,
    passwordHash,
  ];

  await sheetsApiCall('/values/employees!A:L:append?valueInputOption=RAW', {
    method: 'POST',
    body: JSON.stringify({ values: [row] }),
  });
  return { id, nip };
}

/** Ubah kolom kredensial/role/status untuk user yang sudah ada. */
async function updateUserRecord(nip, patch) {
  if (patch.passwordHash !== undefined && !isUsablePasswordHash(patch.passwordHash)) {
    throw new Error('PASSWORD_HASH_TIDAK_VALID');
  }

  const meta = await sheetsApiCall('?fields=sheets.properties.title');
  const hasSheet = meta.sheets.some((sheet) => sheet.properties.title === 'employees');
  if (!hasSheet) throw new Error('SHEET_EMPLOYEES_TIDAK_ADA');

  const read = await sheetsApiCall('/values/employees!A1:L1000');
  const rows = read.values || [];
  const normalized = String(nip || '').trim().toLowerCase();
  let rowNumber = -1;
  for (let index = 1; index < rows.length; index += 1) {
    if (String(rows[index][2] || '').trim().toLowerCase() === normalized) {
      rowNumber = index + 1;
      break;
    }
  }
  if (rowNumber === -1) throw new Error('USER_TIDAK_DITEMUKAN');

  const row = (rows[rowNumber - 1] || []).slice();
  while (row.length < 12) row.push('');
  if (patch.passwordHash !== undefined) row[11] = patch.passwordHash;
  if (patch.roleLevel !== undefined) row[9] = patch.roleLevel;
  if (patch.active !== undefined) row[10] = patch.active ? 'TRUE' : 'FALSE';
  if (patch.nama !== undefined) row[1] = String(patch.nama || '').trim();
  if (patch.jabatan !== undefined) row[3] = String(patch.jabatan || '').trim();
  if (patch.id_outlet !== undefined) row[4] = String(patch.id_outlet || '').trim();
  if (patch.kc_kcp !== undefined) row[5] = String(patch.kc_kcp || '').trim();
  if (patch.semboyan_cabang !== undefined) row[6] = String(patch.semboyan_cabang || '').trim();

  await sheetsApiCall(
    `/values/employees!A${rowNumber}:L${rowNumber}?valueInputOption=RAW`,
    { method: 'PUT', body: JSON.stringify({ values: [row] }) }
  );
  return { row: rowNumber };
}

/**
 * Baca ID tanggapan yang sudah tersimpan, lalu tambahkan hanya snapshot
 * yang belum ada. Tidak pernah menghapus atau menimpa baris lama.
 */
async function syncTanggapanAppendOnly(db) {
  const items = Array.isArray(db.kekuatanTanggapan) ? db.kekuatanTanggapan : [];
  if (items.length === 0) return null;

  try {
    const read = await sheetsApiCall('/values/kekuatan_tanggapan!A:A');
    const existingIds = (read.values || []).slice(1).map((row) => row[0]);
    const newItems = filterNewTanggapan(items, existingIds);

    if (newItems.length === 0) return null;

    const rows = newItems.map(t => [
      t.id, t.kekuatan_realisasi_id, t.responder_id, t.isi, t.created_at || new Date().toISOString()
    ]);

    await sheetsApiCall(
      '/values/kekuatan_tanggapan!A:E:append?valueInputOption=RAW',
      {
        method: 'POST',
        body: JSON.stringify({ values: rows })
      }
    );
    return null;
  } catch (error) {
    return { range: 'kekuatan_tanggapan!A:E', message: 'Gagal menambahkan tanggapan.' };
  }
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function columnLetter(index) {
  let result = '';
  let remaining = index;
  while (remaining > 0) {
    const remainder = (remaining - 1) % 26;
    result = String.fromCharCode(65 + remainder) + result;
    remaining = Math.floor((remaining - 1) / 26);
  }
  return result;
}

/**
 * Bangun update rectangular untuk satu tabel. Baris yang dihapus klien
 * ditulis sebagai baris kosong sampai jumlah baris kanonik sebelumnya,
 * supaya tidak muncul lagi saat data ditarik dari Sheets.
 */
function buildTableUpdate(table, columnCount, rows, canonicalCount = 0) {
  const currentRows = asArray(rows);
  const targetRows = Math.max(currentRows.length, Number(canonicalCount) || 0);
  if (targetRows === 0) return null;

  const values = [];
  for (let index = 0; index < targetRows; index += 1) {
    values.push(currentRows[index] || Array(columnCount).fill(''));
  }
  return {
    range: `${table}!A2:${columnLetter(columnCount)}${targetRows + 1}`,
    values,
  };
}

const PROSPEK_TABLES = [
  { table: 'daftar_perorangan', key: 'perorangan', columns: 16 },
  { table: 'daftar_gedung', key: 'gedung', columns: 20 },
  { table: 'daftar_instansi', key: 'instansi', columns: 20 },
  { table: 'daftar_koperasi', key: 'koperasi', columns: 20 },
  { table: 'daftar_masjid', key: 'masjid', columns: 21 },
  { table: 'daftar_perumahan', key: 'perumahan', columns: 20 },
  { table: 'daftar_perusahaan', key: 'perusahaan', columns: 20 },
  { table: 'daftar_pusat_bisnis', key: 'pusat_bisnis', columns: 20 },
  { table: 'daftar_sekolah', key: 'sekolah', columns: 20 },
];

function prospekRow(item, index, key, now) {
  const base = [item.id, item.employee_id, index + 1, item.nama, item.jumlah || '', item.alamat];
  if (key === 'perorangan') {
    return [
      item.id, item.employee_id, index + 1, item.nama, item.alamat, item.kota,
      item.no_hp_kantor, item.alamat_email, item.potensi, item.marketing_pic,
      item.tanggal_kunjungan, item.keterangan_kunjungan, item.monitoring_rutin,
      item.keterangan_umum, now, now,
    ];
  }
  if (key === 'masjid') {
    return [
      ...base, item.wilayah || '', item.kota, item.kontak_person || '',
      item.no_hp_kantor, item.no_fax || '', item.alamat_email, item.potensi,
      item.marketing_pic, item.tanggal_kunjungan, '', item.keterangan_kunjungan,
      item.monitoring_rutin, item.keterangan_umum, now, now,
    ];
  }
  return [
    ...base, item.kota, item.kontak_person || '', item.no_hp_kantor,
    item.no_fax || '', item.alamat_email, item.potensi, item.marketing_pic,
    item.tanggal_kunjungan, '', item.keterangan_kunjungan, item.monitoring_rutin,
    item.keterangan_umum, now, now,
  ];
}

/**
 * Susun seluruh update tabel (kecuali employees dan kekuatan_tanggapan).
 * `canonicalDb` dipakai untuk menentukan berapa baris lama harus dikosongkan.
 */
function buildSyncUpdates(db, canonicalDb = {}) {
  const updates = [];
  const now = new Date().toISOString();
  const add = (table, columns, rows, canonicalCount) => {
    const update = buildTableUpdate(table, columns, rows, canonicalCount);
    if (update) updates.push(update);
  };

  add('kekuatan_realisasi', 9,
    asArray(db.kekuatanRealisasi).map((r) => [
      r.id, r.employee_id, r.master_id, r.periode_start, r.periode_finish,
      r.target, r.realisasi, now, now,
    ]),
    asArray(canonicalDb.kekuatanRealisasi).length);

  add('my_hopes', 6,
    asArray(db.myHopes).map((h) => [h.id, h.employee_id, h.judul, h.isi_harapan, h.created_at, now]),
    asArray(canonicalDb.myHopes).length);

  add('dominant_activities', 9,
    asArray(db.dominantActivities).map((d) => [
      d.id, d.employee_id, d.nomor_urut, d.aktivitas, d.periode_start,
      d.periode_finish, d.realisasi, now, now,
    ]),
    asArray(canonicalDb.dominantActivities).length);

  add('personal_targets', 8,
    asArray(db.personalTargets).map((t) => [
      t.id, t.employee_id, t.periode_start, t.periode_finish,
      t.target_personal, t.review_evaluasi, now, now,
    ]),
    asArray(canonicalDb.personalTargets).length);

  add('plan_realisasi_log', 10,
    asArray(db.planRealisasiLogs).map((l) => [
      l.id, l.employee_id, l.tipe_periode, l.tanggal_periode, l.plan_rencana,
      l.riil_realisasi, l.konseling, l.komitmen, now, now,
    ]),
    asArray(canonicalDb.planRealisasiLogs).length);

  add('rencana_kerja_tahunan', 8,
    asArray(db.rencanaKerjaTahunan).map((r) => [
      r.id, r.employee_id, r.tahun, r.nomor_urut, r.program, r.keterangan, now, now,
    ]),
    asArray(canonicalDb.rencanaKerjaTahunan).length);

  const prospekItems = asArray(db.prospekItems);
  const canonicalProspek = asArray(canonicalDb.prospekItems);
  PROSPEK_TABLES.forEach((p) => {
    const items = prospekItems.filter((item) => item.kategori === p.key);
    const canonicalCount = canonicalProspek.filter((item) => item.kategori === p.key).length;
    add(p.table, p.columns, items.map((item, index) => prospekRow(item, index, p.key, now)), canonicalCount);
  });

  // uker adalah master read-only dari Sheets; tidak pernah ditimpa oleh klien.
  return updates;
}

/**
 * Sinkronisasi data aplikasi ke Google Sheets API v4
 */
async function syncDatabase(db, options = {}) {
  const canonicalDb = options.canonicalDb || {};
  const valueUpdates = [];

  // 1. employees — kredensial TIDAK pernah dipercaya dari payload klien.
  // `options.users` hanya dipakai oleh tooling lokal yang dipercaya;
  // permintaan HTTP selalu memakai data kanonik dari sheet.
  let usersToWrite = options.users || null;
  if (!usersToWrite) {
    try {
      usersToWrite = await readEmployees();
    } catch {
      usersToWrite = [];
    }
  }
  if (usersToWrite.length > 0) {
    const rows = usersToWrite.map(u => [
      u.id, u.nama, u.nip, u.jabatan, u.kc_kcp, u.semboyan_cabang, new Date().toISOString(), new Date().toISOString(), u.roleLevel, u.active, normalizePasswordHash(u.passwordHash || u.password)
    ]);
    valueUpdates.push({
      range: `employees!A2:K${rows.length + 1}`,
      values: rows,
    });
  }

  // Semua tabel data ditulis rectangular. Baris yang dihapus klien ditulis
  // sebagai baris kosong, sehingga tidak muncul lagi saat dibaca ulang.
  valueUpdates.push(...buildSyncUpdates(db, canonicalDb));

  // kekuatan_tanggapan ditangani terpisah: append-only, tanpa menimpa
  // baris yang sudah ada. Lihat syncTanggapanAppendOnly di atas.

  // Tanggapan selalu ditambahkan, tidak pernah ditimpa oleh snapshot klien.
  const tanggapanFailure = await syncTanggapanAppendOnly(db);

  // Kirim per-range agar satu sheet yang belum dibuat / gagal tidak
  // memblokir sinkronisasi sheet lain.
  const failures = tanggapanFailure ? [tanggapanFailure] : [];
  for (const update of valueUpdates) {
    try {
      await sheetsApiCall(
        `/values/${encodeURIComponent(update.range)}?valueInputOption=RAW`,
        {
          method: 'PUT',
          body: JSON.stringify({ values: update.values })
        }
      );
    } catch (error) {
      failures.push({ range: update.range, message: 'Gagal menyinkronkan range ini.' });
    }
  }

  const rangeFailureCount = failures.length - (tanggapanFailure ? 1 : 0);
  return {
    status: failures.length === 0 ? 'ok' : 'partial',
    updatedRanges: valueUpdates.length - rangeFailureCount,
    failedRanges: failures.length,
    failures,
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  buildSyncUpdates,
  buildTableUpdate,
  createUserRecord,
  findUserByNip,
  needsAdminSetup,
  readAllSheets,
  readEmployees,
  syncDatabase,
  testConnection,
  toPublicUser,
  updateUserRecord
};
