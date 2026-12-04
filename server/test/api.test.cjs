process.env.NODE_ENV = 'test';
process.env.PGDATABASE = 'logbook_test';
process.env.LOGBOOK_SESSION_SECRET = 'test-session-secret-0123456789abcdef';
process.env.LOGBOOK_SETUP_NIP = '00000000';
process.env.LOGBOOK_SETUP_TOKEN = 'test-setup-token-abcdef';

const test = require('node:test');
const assert = require('node:assert/strict');
const { Client } = require('pg');

const ADMIN_NIP = '00000000';
const RCEO_NIP = '20260301';
const BM_NIP = '20260201';
const STAFF_KC_NIP = '20260101';
const STAFF_KCP_NIP = '20260102';

let server;
let baseUrl;
let db;

async function recreateDatabase() {
  const admin = new Client({
    host: 'localhost',
    port: 5432,
    database: 'postgres',
    user: process.env.PGUSER || undefined,
  });
  await admin.connect();
  await admin.query('DROP DATABASE IF EXISTS logbook_test WITH (FORCE)');
  await admin.query('CREATE DATABASE logbook_test');
  await admin.end();
}

async function login(nip, password) {
  require('../httpUtils.cjs').resetRateLimits();
  const res = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nip, password }),
  });
  assert.equal(res.status, 200, `login ${nip} harus berhasil`);
  const setCookie = res.headers.get('set-cookie');
  assert.ok(setCookie, 'cookie sesi harus diset');
  return setCookie.split(';')[0];
}

function call(cookie, path, init = {}) {
  const headers = { ...(init.headers || {}) };
  if (cookie) headers.cookie = cookie;
  if (init.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  return fetch(`${baseUrl}${path}`, { ...init, headers });
}

async function json(res) {
  return res.json();
}

test.before(async () => {
  await recreateDatabase();
  db = require('../db.cjs');
  const { runMigrations } = require('../db/migrate.cjs');
  await runMigrations();
  const { seed } = require('../db/seed.cjs');
  await seed();
  const app = require('../index.cjs');
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  if (db) await db.closePool();
});

test('login setiap role dan role tidak berubah setelah snapshot', async () => {
  const cases = [
    [ADMIN_NIP, 'admin12345', 'ADMIN'],
    [RCEO_NIP, 'rceo12345', 'RCEO'],
    [BM_NIP, 'bm12345', 'BM'],
    [STAFF_KC_NIP, 'staff12345', 'STAFF'],
  ];
  for (const [nip, password, role] of cases) {
    const cookie = await login(nip, password);
    const res = await call(cookie, '/api/auth/me');
    const body = await json(res);
    assert.equal(body.user.role, role);
  }
});

test('password disimpan sebagai scrypt, bukan plaintext', async () => {
  const result = await db.query('SELECT password_hash FROM users WHERE nip = $1', [STAFF_KC_NIP]);
  assert.match(result.rows[0].password_hash, /^scrypt\$1\$[a-f0-9]{32}\$[a-f0-9]{64}$/);
});

test('RCEO dapat melihat data Staff dan memberi komentar, Staff melihat tanggapan', async () => {
  const staffCookie = await login(STAFF_KC_NIP, 'staff12345');
  const rceoCookie = await login(RCEO_NIP, 'rceo12345');

  const created = await call(staffCookie, '/api/logbook/kekuatan-realisasi', {
    method: 'POST',
    body: JSON.stringify({
      master_id: 1,
      periode_start: '2026-10-01',
      periode_finish: '2026-12-31',
      target: '100%',
      realisasi: '90%',
    }),
  });
  assert.equal(created.status, 201);
  const record = (await json(created)).data;

  const staffMe = (await json(await call(staffCookie, '/api/auth/me'))).user;
  const rceoSnapshot = await json(await call(rceoCookie, '/api/snapshot'));
  const rceoSeesRecord = rceoSnapshot.data.kekuatanRealisasi.some((r) => r.id === record.id);
  assert.equal(rceoSeesRecord, true, 'RCEO harus melihat record staff (bug lama tidak boleh kembali)');
  assert.ok(rceoSnapshot.data.users.length >= 4);

  const commented = await call(rceoCookie, '/api/comments', {
    method: 'POST',
    body: JSON.stringify({
      employeeId: staffMe.id,
      section: 'KEKUATAN',
      recordId: record.id,
      body: 'Bagus, pertahankan.',
    }),
  });
  assert.equal(commented.status, 201);

  const staffSnapshot = await json(await call(staffCookie, '/api/snapshot'));
  const tanggapan = staffSnapshot.data.kekuatanTanggapan.find(
    (t) => t.kekuatan_realisasi_id === record.id
  );
  assert.ok(tanggapan, 'Staff harus melihat tanggapan RCEO');
  assert.equal(tanggapan.isi, 'Bagus, pertahankan.');
});

test('BM hanya melihat Staff satu cabang dan tidak bisa menanggapi cabang lain', async () => {
  const bmCookie = await login(BM_NIP, 'bm12345');
  const snapshot = await json(await call(bmCookie, '/api/snapshot'));
  const nips = snapshot.data.users.map((u) => u.nip);

  assert.ok(nips.includes(STAFF_KC_NIP), 'Staff cabang sama harus terlihat');
  assert.equal(nips.includes(STAFF_KCP_NIP), false, 'Staff cabang lain tidak boleh terlihat');

  const targets = (await json(await call(bmCookie, '/api/monitoring/employees'))).employees;
  assert.ok(targets.every((t) => t.branch_name === 'KC Banda Aceh'));

  const otherStaff = await db.query('SELECT id FROM users WHERE nip = $1', [STAFF_KCP_NIP]);
  const forbidden = await call(bmCookie, '/api/comments', {
    method: 'POST',
    body: JSON.stringify({
      employeeId: Number(otherStaff.rows[0].id),
      section: 'MY_HOPE',
      body: 'Tidak boleh.',
    }),
  });
  assert.equal(forbidden.status, 403);
});

test('Staff tidak dapat menghapus catatan milik orang lain', async () => {
  const staff1 = await login(STAFF_KC_NIP, 'staff12345');
  const staff2 = await login(STAFF_KCP_NIP, 'staff12345');

  const created = await call(staff2, '/api/logbook/dominant-activities', {
    method: 'POST',
    body: JSON.stringify({
      aktivitas: 'Kunjungan prospek',
      periode_start: '2026-10-01',
      periode_finish: '2026-12-31',
      realisasi: 'selesai',
    }),
  });
  const record = (await json(created)).data;

  const attempt = await call(staff1, `/api/logbook/dominant-activities/${record.id}`, {
    method: 'DELETE',
  });
  assert.equal(attempt.status, 404);

  const stillThere = await db.query('SELECT id FROM dominant_activities WHERE id = $1', [record.id]);
  assert.equal(stillThere.rowCount, 1);
});

test('Staff tidak boleh memberi komentar supervisi', async () => {
  const staffCookie = await login(STAFF_KC_NIP, 'staff12345');
  const me = (await json(await call(staffCookie, '/api/auth/me'))).user;
  const res = await call(staffCookie, '/api/comments', {
    method: 'POST',
    body: JSON.stringify({ employeeId: me.id, section: 'MY_HOPE', body: 'x' }),
  });
  assert.equal(res.status, 403);
});

test('ADMIN tidak punya akses logbook tetapi bisa mengelola user dan organisasi', async () => {
  const adminCookie = await login(ADMIN_NIP, 'admin12345');

  const logbook = await call(adminCookie, '/api/logbook/kekuatan-realisasi', {
    method: 'POST',
    body: JSON.stringify({
      master_id: 1,
      periode_start: '2026-10-01',
      periode_finish: '2026-12-31',
      target: 'x',
      realisasi: 'y',
    }),
  });
  assert.equal(logbook.status, 403);

  const adminSnapshot = await json(await call(adminCookie, '/api/snapshot'));
  assert.equal(adminSnapshot.data.kekuatanRealisasi.length, 0, 'ADMIN tidak menerima data logbook');

  const area = await call(adminCookie, '/api/admin/areas', {
    method: 'POST',
    body: JSON.stringify({ name: 'Kabupaten Pidie' }),
  });
  assert.equal(area.status, 201);
  const areaBody = await json(area);

  const branch = await call(adminCookie, '/api/admin/branches', {
    method: 'POST',
    body: JSON.stringify({ area_id: areaBody.area.id, name: 'KC Sigli' }),
  });
  assert.equal(branch.status, 201);
  const branchBody = await json(branch);

  const created = await call(adminCookie, '/api/admin/users', {
    method: 'POST',
    body: JSON.stringify({
      nip: '20260999',
      nama: 'Pegawai Baru',
      jabatan: 'Staff',
      role: 'STAFF',
      branch_id: branchBody.branch.id,
      password: 'rahasia123',
    }),
  });
  assert.equal(created.status, 201);
});

test('satu reviewer hanya punya satu komentar per record; edit menimpa dan menandai edited', async () => {
  const staffCookie = await login(STAFF_KC_NIP, 'staff12345');
  const rceoCookie = await login(RCEO_NIP, 'rceo12345');
  const bmCookie = await login(BM_NIP, 'bm12345');
  const staffMe = (await json(await call(staffCookie, '/api/auth/me'))).user;

  const created = await call(staffCookie, '/api/logbook/my-hopes', {
    method: 'POST',
    body: JSON.stringify({ judul: 'Harapan', isi_harapan: 'Semoga sukses' }),
  });
  const hope = (await json(created)).data;

  const first = await call(rceoCookie, '/api/comments', {
    method: 'POST',
    body: JSON.stringify({
      employeeId: staffMe.id,
      section: 'MY_HOPE',
      recordId: hope.id,
      body: 'Komentar awal',
    }),
  });
  assert.equal(first.status, 201);
  const firstComment = (await json(first)).comment;
  assert.equal(firstComment.edited, false);

  const second = await call(rceoCookie, '/api/comments', {
    method: 'POST',
    body: JSON.stringify({
      employeeId: staffMe.id,
      section: 'MY_HOPE',
      recordId: hope.id,
      body: 'Komentar diperbarui',
    }),
  });
  const secondComment = (await json(second)).comment;
  assert.equal(secondComment.id, firstComment.id, 'edit harus menimpa komentar yang sama');
  assert.equal(secondComment.body, 'Komentar diperbarui');
  assert.equal(secondComment.edited, true);

  const rceoRows = await db.query(
    `SELECT count(*)::int AS total FROM supervisory_comments
     WHERE employee_id = $1 AND section = 'MY_HOPE' AND record_id = $2 AND reviewer_id = $3`,
    [staffMe.id, hope.id, secondComment.reviewer_id]
  );
  assert.equal(rceoRows.rows[0].total, 1);

  const bmComment = await call(bmCookie, '/api/comments', {
    method: 'POST',
    body: JSON.stringify({
      employeeId: staffMe.id,
      section: 'MY_HOPE',
      recordId: hope.id,
      body: 'Catatan BM',
    }),
  });
  assert.equal(bmComment.status, 201);

  const total = await db.query(
    `SELECT count(*)::int AS total FROM supervisory_comments
     WHERE employee_id = $1 AND section = 'MY_HOPE' AND record_id = $2`,
    [staffMe.id, hope.id]
  );
  assert.equal(total.rows[0].total, 2, 'RCEO dan BM masing-masing punya satu komentar');
});

test('tidak ada endpoint hapus komentar', async () => {
  const rceoCookie = await login(RCEO_NIP, 'rceo12345');
  const res = await call(rceoCookie, '/api/comments/1', { method: 'DELETE' });
  assert.equal(res.status, 404);
});

test('RCEO dapat memberi catatan general cabang; staff/BM satu cabang melihatnya', async () => {
  const rceoCookie = await login(RCEO_NIP, 'rceo12345');
  const staffCookie = await login(STAFF_KC_NIP, 'staff12345');
  const bmCookie = await login(BM_NIP, 'bm12345');
  const otherStaffCookie = await login(STAFF_KCP_NIP, 'staff12345');
  const adminCookie = await login(ADMIN_NIP, 'admin12345');

  const staffMe = (await json(await call(staffCookie, '/api/auth/me'))).user;
  const otherMe = (await json(await call(otherStaffCookie, '/api/auth/me'))).user;
  const branchId = Number(staffMe.branch_id);
  assert.ok(branchId, 'staff harus punya cabang');
  assert.notEqual(Number(otherMe.branch_id), branchId, 'staff uji harus beda cabang');

  const created = await call(rceoCookie, '/api/branch-comments', {
    method: 'POST',
    body: JSON.stringify({
      branchId,
      body: 'Catatan general untuk seluruh tim cabang.',
    }),
  });
  assert.equal(created.status, 201);
  const createdComment = (await json(created)).comment;
  assert.equal(createdComment.branch_id, branchId);
  assert.equal(createdComment.reviewer_role, 'RCEO');
  assert.equal(createdComment.edited, false);

  const updated = await call(rceoCookie, '/api/branch-comments', {
    method: 'POST',
    body: JSON.stringify({
      branchId,
      body: 'Catatan general yang diperbarui.',
    }),
  });
  assert.equal(updated.status, 201);
  const updatedComment = (await json(updated)).comment;
  assert.equal(updatedComment.id, createdComment.id, 'edit menimpa catatan yang sama');
  assert.equal(updatedComment.body, 'Catatan general yang diperbarui.');
  assert.equal(updatedComment.edited, true);

  const staffGet = await call(staffCookie, `/api/branch-comments?branchId=${branchId}`);
  assert.equal(staffGet.status, 200);
  const staffComments = (await json(staffGet)).comments;
  assert.equal(staffComments.length, 1);
  assert.equal(staffComments[0].body, 'Catatan general yang diperbarui.');

  const bmGet = await call(bmCookie, `/api/branch-comments?branchId=${branchId}`);
  assert.equal(bmGet.status, 200);

  const otherGet = await call(
    otherStaffCookie,
    `/api/branch-comments?branchId=${branchId}`
  );
  assert.equal(otherGet.status, 403, 'staff cabang lain tidak boleh membaca');

  const bmPost = await call(bmCookie, '/api/branch-comments', {
    method: 'POST',
    body: JSON.stringify({ branchId, body: 'BM tidak boleh menulis.' }),
  });
  assert.equal(bmPost.status, 403, 'hanya RCEO yang boleh menulis');

  const adminGet = await call(adminCookie, `/api/branch-comments?branchId=${branchId}`);
  assert.equal(adminGet.status, 403, 'ADMIN tidak punya akses cabang');

  const snapshot = await json(await call(staffCookie, '/api/snapshot'));
  assert.ok(Array.isArray(snapshot.data.branchComments));
  assert.ok(snapshot.data.branchComments.every((item) => item.branch_id === branchId));
  assert.ok(
    snapshot.data.branchComments.some((item) => item.body === 'Catatan general yang diperbarui.'),
    'snapshot staff harus memuat catatan cabangnya'
  );
});

test('monitoring org tree ter-scope dan menyertakan manajer cabang', async () => {
  const rceoCookie = await login(RCEO_NIP, 'rceo12345');
  const rceoOrg = await json(await call(rceoCookie, '/api/monitoring/org'));
  assert.equal(rceoOrg.status, 'ok');
  const bandaArea = rceoOrg.areas.find((area) => area.name === 'Kota Banda Aceh');
  assert.ok(bandaArea, 'RCEO harus melihat area Kota Banda Aceh');
  const kcBanda = bandaArea.branches.find((branch) => branch.name === 'KC Banda Aceh');
  assert.ok(kcBanda, 'RCEO harus melihat cabang KC Banda Aceh');
  assert.ok(
    kcBanda.managers.some((manager) => manager.nip === BM_NIP),
    'manajer BM harus disertakan'
  );

  const bmCookie = await login(BM_NIP, 'bm12345');
  const bmOrg = await json(await call(bmCookie, '/api/monitoring/org'));
  assert.equal(bmOrg.areas.length, 1);
  assert.equal(bmOrg.areas[0].branches.length, 1);
  assert.equal(bmOrg.areas[0].branches[0].name, 'KC Banda Aceh');

  const staffCookie = await login(STAFF_KC_NIP, 'staff12345');
  assert.equal((await call(staffCookie, '/api/monitoring/org')).status, 403);

  const adminCookie = await login(ADMIN_NIP, 'admin12345');
  assert.equal((await call(adminCookie, '/api/monitoring/org')).status, 403);
});
