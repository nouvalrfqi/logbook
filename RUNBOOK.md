# RUNBOOK — Digital Employee Logbook BSI Region 1

Panduan operasional untuk menjalankan, mengembangkan, menguji, dan men-deploy aplikasi.

---

## 1. Ringkasan

Aplikasi logbook pegawai dengan 4 role:

| Role | Tugas utama |
|---|---|
| STAFF | Mengisi dan mengelola logbook pribadi |
| BM | Logbook pribadi + memantau/mengomentari staff satu cabang |
| RCEO | Memantau semua cabang, komentar per section/record, dan catatan general per cabang |
| ADMIN | Mengelola user, role, area, dan cabang; tidak mengisi logbook |

Fitur utama:
- Monitoring **Area → Cabang → Pegawai → Rekap**.
- Komentar per section/record dan catatan general RCEO per cabang.
- Catatan Section (komentar level section) sedang **dinonaktifkan via feature flag**.

---

## 2. Stack

### Frontend
- React 19 + TypeScript
- Vite 6
- React Router 7
- Lucide React
- CSS custom “Gravity” (`src/styles/gravity-themes.css`)
- Context API (`Auth`, `Database`, `Toast`, `Theme`)

### Backend
- Node.js + Express 5 (CommonJS, `server/*.cjs`)
- PostgreSQL via `pg`
- Raw SQL + repository pattern, tanpa ORM
- Session cookie HMAC httpOnly, password scrypt
- RBAC dan scoping ditegakkan di server

### Database
- PostgreSQL
- Migrasi SQL manual di `server/db/migrations/`
- Tabel organisasi: `areas` → `branches` → `users`
- Tabel logbook: `kekuatan_*`, `my_hopes`, `dominant_activities`, `personal_targets`, `plan_realisasi_log`, `rencana_kerja_tahunan`, `rencana_kerja_mingguan`, `prospek_items`
- Komentar: `supervisory_comments`, `branch_comments`

### Testing
- Vitest + Testing Library + jsdom (frontend)
- `node:test` (server, database `logbook_test`)
- Playwright untuk E2E manual/scratchpad

---

## 3. Prasyarat

- Node.js 20+ (mesin ini Node 23)
- npm
- PostgreSQL berjalan
- `psql` / `createdb` tersedia di PATH
- Port yang dipakai:
  - API: **4000**
  - Vite dev: **5174** di mesin ini (default config 5173)

Cek:

```bash
node -v
npm -v
psql --version
```

---

## 4. Quick start

```bash
# 1. Database
createdb logbook

# 2. Environment
cp .env.example .env.local
# edit .env.local: DATABASE_URL / PG*, LOGBOOK_SESSION_SECRET

# 3. Dependency
npm install --include=dev

# 4. Schema + seed awal
npm run db:migrate
npm run db:seed

# 5. Development (dua terminal)
NODE_ENV=development npm run dev:api
NODE_ENV=development npm run dev -- --port 5174 --strictPort
```

Buka **http://localhost:5174**.

Untuk production-like:

```bash
npm run build
npm start
```

Buka **http://localhost:4000**.

---

## 5. Environment variables

Salin `.env.example` ke `.env.local`. File `.env.local` **jangan di-commit**.

| Variable | Wajib | Fungsi |
|---|---|---|
| `DATABASE_URL` | salah satu | Connection string PostgreSQL |
| `PGHOST` / `PGPORT` / `PGDATABASE` / `PGUSER` / `PGPASSWORD` | alternatif | Dipakai jika `DATABASE_URL` kosong |
| `PORT` | tidak | Port API, default `4000` |
| `LOGBOOK_SESSION_SECRET` | produksi | Rahasia cookie session, minimal 32 karakter |
| `LOGBOOK_SETUP_NIP` | opsional | NIP yang boleh memakai `/api/auth/setup` |
| `LOGBOOK_SETUP_TOKEN` | opsional | Token bootstrap setup admin, minimal 16 karakter |
| `LOGBOOK_TRUST_PROXY` | opsional | Set `1` hanya di belakang reverse proxy terpercaya |
| `LOGBOOK_API_URL` | opsional | Target proxy Vite; default `http://localhost:4000` |
| `VITE_ENABLE_SECTION_COMMENTS` | opsional | `true` untuk menampilkan Catatan Section; default `false` |

Catatan:
- Di development, jika `LOGBOOK_SESSION_SECRET` kosong, server memakai secret sementara; session hilang saat restart.
- Di production, `LOGBOOK_SESSION_SECRET` wajib.
- Env `VITE_*` dibaca saat Vite start/build; restart Vite setelah mengubahnya.

---

## 6. Menjalankan development

### Opsi A — dua terminal (disarankan di mesin ini)

Terminal 1:

```bash
NODE_ENV=development npm run dev:api
```

Terminal 2:

```bash
NODE_ENV=development npm run dev -- --port 5174 --strictPort
```

Kenapa:
- API dan Vite adalah dua proses berbeda.
- API di `4000`; Vite di `5174`.
- Vite mem-proxy `/api` ke `http://localhost:4000`.
- `--` meneruskan `--port`/`--strictPort` ke Vite, bukan ke npm.
- `--strictPort` mencegah Vite diam-diam pindah port.

### Opsi B — satu terminal

```bash
NODE_ENV=development npm run dev:all
```

`dev:all` menjalankan API + Vite dengan `concurrently -k`.
Namun Vite memakai port default **5173**. Jika 5173 bentrok, gunakan Opsi A.

### Cek proses/port

```bash
lsof -nP -iTCP:4000 -sTCP:LISTEN
lsof -nP -iTCP:5174 -sTCP:LISTEN
```

---

## 7. Production

```bash
npm run build
npm start
```

- `npm run build` = `tsc -b` (typecheck) + `vite build`.
- Output frontend ada di `dist/`.
- `npm start` = `NODE_ENV=production node server/index.cjs`.
- Express menyajikan `dist/` + API pada port `4000`.
- Satu origin: tidak perlu CORS, cookie dan CSP lebih sederhana.

Pastikan:
- `LOGBOOK_SESSION_SECRET` sudah diset.
- `NODE_ENV=production` (sudah ada di script `start`).
- Reverse proxy meneruskan header yang sesuai; set `LOGBOOK_TRUST_PROXY=1` bila perlu.
- Baca `PRODUCTION-CHECKLIST.md`.

### Preview build (opsional)

```bash
npm run preview
```

Ini hanya preview statis Vite. Untuk simulasi production sebenarnya, gunakan `npm start`.

---

## 8. Database

### Migrasi

```bash
npm run db:migrate
```

- Membaca `server/db/migrations/*.sql` berurutan.
- Mencatat file yang sudah dijalankan di `schema_migrations`.
- Idempotent: file yang sudah ada di-skip.
- Jalankan setiap kali ada migration baru.

### Seed awal

```bash
npm run db:seed
```

- Mengisi area/cabang/akun demo minimal.
- Bersifat **additive**; tidak menghapus data.
- Seed bukan reset dan bukan pengganti data demo realistis.

### Data demo realistis

Database saat ini berisi:
- 3 area: Kota Banda Aceh, Kabupaten Aceh Besar, Kabupaten Pidie
- 5 cabang
- 14 pegawai (5 BM + 9 staff)
- Logbook, komentar, dan catatan RCEO per cabang

`demo-data.sql` adalah **snapshot data-only**, bukan migration. Gunakan untuk arsip/investigasi. Untuk backup/restore serius gunakan `pg_dump` penuh.

### Backup

```bash
pg_dump "$DATABASE_URL" > backup-$(date +%Y%m%d-%H%M%S).sql
```

Jika memakai komponen PG:

```bash
PGHOST=localhost PGDATABASE=logbook pg_dump -U "$PGUSER" > backup.sql
```

### Cek tabel

```bash
psql "$DATABASE_URL" -c "\dt"
psql "$DATABASE_URL" -c "select * from schema_migrations order by name;"
```

---

## 9. Testing

```bash
npm test                 # frontend + server
npm run test:watch       # Vitest watch
npm run test:server      # integration server saja
npx tsc --noEmit         # typecheck
npm run build            # typecheck + production build
```

- Server test memakai database **`logbook_test`** dan membuat ulang database tersebut.
- Database demo `logbook` tidak disentuh oleh server test.
- Server test butuh permission untuk `DROP DATABASE`/`CREATE DATABASE`.
- Playwright E2E ada di scratchpad, bukan dependency aplikasi.

---

## 10. Akses dari perangkat lain (LAN)

1. Cek IP Wi-Fi Mac:
   ```bash
   ipconfig getifaddr en0
   ```
2. Jalankan dev server dengan `host: true` (sudah ada di `vite.config.ts`).
3. Buka di perangkat lain:
   ```text
   http://<IP-Wi-Fi>:5174
   ```
4. Jangan pakai `localhost` di perangkat lain.
5. API tetap diakses lewat proxy Vite; port 4000 tidak perlu dibuka ke LAN.

Tidak perlu mendaftarkan IP di aplikasi. Vite mengizinkan host berupa IP literal.
`allowedHosts` hanya diperlukan untuk hostname/domain.

Jika timeout:
- Pastikan IP HP satu subnet (`192.168.120.x`).
- Cek firewall macOS.
- Cek **AP/client isolation** atau guest network di router.
- Pastikan tidak ada VPN.
- Coba `ping` dari Mac ke IP HP.

---

## 11. Akun demo

### RCEO
- NIP `20260301` / `rceo12345`

### Branch Manager — password `bm12345`
| Nama | NIP | Cabang |
|---|---|---|
| Siti Rahmawati | `20260201` | KC Banda Aceh |
| Teuku Rizal | `20260202` | KCP Banda Aceh Daud Beureueh |
| Zulkifli Ahmad | `20260203` | KC Jantho |
| Syarifuddin | `20260204` | KCP Padang Tiji |
| Muhammad Iqbal | `20260401` | KC Sigli |

### Staff — password `staff12345`
| Nama | NIP | Cabang |
|---|---|---|
| Ahmad Fauzi | `20260101` | KC Banda Aceh |
| Fadhil Ramadhan | `20260102` | KCP Banda Aceh Daud Beureueh |
| Nurul Hidayah | `20260103` | KCP Banda Aceh Daud Beureueh |
| Muhammad Hafiz | `20260104` | KC Jantho |
| Rahmat Hidayat | `20260105` | KC Jantho |
| Aulia Rahmi | `20260106` | KCP Padang Tiji |
| Rizky Maulana | `20260402` | KC Sigli |
| Cut Mutia Sari | `20260403` | KCP Padang Tiji |
| Fajar Pratama | `20260404` | KC Sigli |

ADMIN mengikuti `LOGBOOK_SETUP_NIP` atau akun admin yang sudah ada.

---

## 12. Fitur flags dan perilaku saat ini

| Fitur | Status |
|---|---|
| Catatan Section (komentar level section) | OFF via `VITE_ENABLE_SECTION_COMMENTS=false` |
| Komentar per section/record | ON |
| Catatan general RCEO per cabang | ON |
| Monitoring Area/Cabang | ON |
| Rekap & Komentar | ON, hanya lewat alur Monitoring → Cabang → Pegawai |

Mengaktifkan Catatan Section:

```bash
VITE_ENABLE_SECTION_COMMENTS=true
```

Lalu restart Vite atau build ulang. Data komentar section lama tidak dihapus.

---

## 13. Troubleshooting

| Gejala | Penyebab umum | Solusi |
|---|---|---|
| `EADDRINUSE` port 4000 | API lain berjalan | `lsof -nP -iTCP:4000 -sTCP:LISTEN`, kill atau ganti `PORT` |
| `EADDRINUSE` port 5173 | Aplikasi lama | Pakai `--port 5174 --strictPort` |
| `npm install` tidak memasang Vite/TS | `NODE_ENV=production` global | `npm install --include=dev` |
| API error koneksi DB | PostgreSQL mati / env salah | cek `DATABASE_URL`/PG*, `psql` |
| `relation ... does not exist` | Migrasi belum jalan | `npm run db:migrate` |
| Login gagal setelah restart | Session secret berubah | set `LOGBOOK_SESSION_SECRET` |
| 401/403 dari API | Session/role/scope | login ulang, cek role/cabang |
| Web blank / asset gagal | CSP/console error | buka DevTools Console; hard refresh |
| `/api` 404 | API tidak jalan / proxy target salah | jalankan `dev:api`; cek `LOGBOOK_API_URL` |
| Data tidak muncul | Snapshot lama | klik “Muat Ulang” atau login ulang |
| LAN timeout | firewall / AP isolation / beda subnet | lihat bagian LAN |
| Test server gagal create DB | user PG tidak boleh create/drop | beri permission atau gunakan user PG yang sesuai |

### Cek cepat API

```bash
curl -s http://localhost:4000/api/health
```

### Cek cepat frontend

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:5174/
```

---

## 14. Struktur folder

```text
src/
  components/     komponen UI, monitoring, recap, branch, comments
  context/        Auth, Database, Toast, Theme
  pages/          halaman route
  router/         route, guard, path, review flow
  services/       pemanggil API
  types/          tipe bersama (AppDatabase, Role, dll.)
  utils/          helper
  styles/         tema Gravity
server/
  index.cjs       entry Express
  config.cjs      env, hash password, secret
  db.cjs          pool PostgreSQL
  db/migrations/  SQL migration
  db/seed.cjs     seed awal
  repositories/   query SQL per domain
  routes/         endpoint API
  test/           integration test
```

---

## 15. Kenapa command-nya begitu

- **Dua proses di dev**: Vite untuk React/HMR, Express untuk API.
- **Proxy `/api`**: frontend memakai URL relative; tidak ada CORS; cookie same-origin.
- **`npm run dev -- --port 5174`**: argumen setelah `--` diteruskan ke Vite.
- **`--include=dev`**: devDependencies dibutuhkan, tetapi `NODE_ENV=production` membuat npm melewatinya.
- **`NODE_ENV=development`**: memastikan mode dev dan secret sementara diizinkan.
- **Migrasi SQL manual**: schema eksplisit, mudah diaudit, tanpa ORM sync.
- **Repository pattern**: SQL terpusat, route tidak penuh query.
- **`npm start`**: Express menyajikan `dist` + API di satu origin.
- **`db:seed` additive**: aman dijalankan ulang; tidak menghapus data demo.

---

## 16. Checklist production

Lihat [`PRODUCTION-CHECKLIST.md`](./PRODUCTION-CHECKLIST.md). Minimal:

- [ ] `LOGBOOK_SESSION_SECRET` kuat dan diset.
- [ ] `NODE_ENV=production`.
- [ ] Password demo diganti.
- [ ] `npm run db:migrate` dijalankan.
- [ ] `npm run build` sukses.
- [ ] Reverse proxy + HTTPS.
- [ ] Backup database.
- [ ] Putuskan status `VITE_ENABLE_SECTION_COMMENTS`.
