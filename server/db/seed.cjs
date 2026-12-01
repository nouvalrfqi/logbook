const config = require('../config.cjs');
const db = require('../db.cjs');
const { runMigrations } = require('./migrate.cjs');
const orgRepo = require('../repositories/org.cjs');
const usersRepo = require('../repositories/users.cjs');

const AREAS = [
  { name: 'Kota Banda Aceh', branches: ['KC Banda Aceh', 'KCP Banda Aceh Daud Beureueh'] },
  { name: 'Kabupaten Aceh Besar', branches: ['KC Jantho'] },
];

const ADMIN_NIP = config.getSetupNip() || '00000000';

const USERS = [
  {
    nip: ADMIN_NIP,
    nama: 'Administrator Sistem',
    jabatan: 'Administrator',
    role: 'ADMIN',
    branch: null,
    password: 'admin12345',
  },
  {
    nip: '20260301',
    nama: 'Imsak Ramadhan',
    jabatan: 'RCEO RO 1 Aceh',
    role: 'RCEO',
    branch: null,
    password: 'rceo12345',
  },
  {
    nip: '20260201',
    nama: 'Siti Rahmawati',
    jabatan: 'Branch Manager',
    role: 'BM',
    branch: 'KC Banda Aceh',
    password: 'bm12345',
  },
  {
    nip: '20260101',
    nama: 'Ahmad Fauzi',
    jabatan: 'Relationship Manager',
    role: 'STAFF',
    branch: 'KC Banda Aceh',
    password: 'staff12345',
  },
  {
    nip: '20260102',
    nama: 'Fadhil Ramadhan',
    jabatan: 'Relationship Manager',
    role: 'STAFF',
    branch: 'KCP Banda Aceh Daud Beureueh',
    password: 'staff12345',
  },
];

async function ensureOrg() {
  const areaIds = {};
  for (const area of AREAS) {
    const created = await orgRepo.createArea(area.name);
    areaIds[area.name] = created.id;
  }
  const branches = await orgRepo.listBranches();
  const branchIds = {};
  branches.forEach((branch) => {
    branchIds[branch.name] = branch.id;
  });
  for (const area of AREAS) {
    for (const name of area.branches) {
      if (branchIds[name]) continue;
      const created = await orgRepo.createBranch({ area_id: areaIds[area.name], name });
      branchIds[name] = created.id;
    }
  }
  return branchIds;
}

async function seedUsers(branchIds) {
  const created = [];
  for (const user of USERS) {
    const existing = await usersRepo.findByNip(user.nip);
    if (existing) continue;
    const id = await usersRepo.createUser(
      {
        nip: user.nip,
        nama: user.nama,
        jabatan: user.jabatan,
        role: user.role,
        branch_id: user.branch ? branchIds[user.branch] : null,
        semboyan_cabang: 'BSI.... Butuh Nyali untuk Nyala',
      },
      config.hashPassword(user.password)
    );
    created.push({ ...user, id });
  }
  return created;
}

async function seed() {
  await runMigrations();
  const branchIds = await ensureOrg();
  const created = await seedUsers(branchIds);

  console.log('[seed] selesai.');
  if (created.length > 0) {
    console.log('[seed] akun demo dibuat:');
    created.forEach((user) => {
      console.log(`  - ${user.role.padEnd(5)} ${user.nip} / ${user.password}`);
    });
  } else {
    console.log('[seed] akun demo sudah ada, tidak ada yang dibuat.');
  }
}

if (require.main === module) {
  seed()
    .catch((error) => {
      console.error('[seed] gagal:', error.message);
      process.exitCode = 1;
    })
    .finally(() => db.closePool());
}

module.exports = { seed };
