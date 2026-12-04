# Digital Employee Logbook — BSI Region 1

Aplikasi logbook pegawai (React + Vite) dengan backend **PostgreSQL** dan 4 role: **STAFF, BM, RCEO, ADMIN**.

Panduan operasional lengkap: [`RUNBOOK.md`](./RUNBOOK.md) — setup, dev/production, database, testing, LAN, akun demo, dan troubleshooting.

## Arsitektur

- **Frontend:** React 19 + TypeScript + Vite (`src/`). UI/komponen/tema lama dipertahankan.
- **Routing:** React Router (`BrowserRouter`). URL berubah per halaman, mendukung refresh, back/forward, dan deep link.
- **Backend:** server Node mandiri (`server/index.cjs`, Express) di port `4000`.
  - Dev: Vite (`5173`) mem-proxy `/api` → `http://localhost:4000`.
  - Produksi: `npm start` menyajikan `dist/` + API.
- **Database:** PostgreSQL. Skema di `server/db/migrations/`.
  - `areas` (kabupaten/kota) → `branches` (KC/KCP) → `users`.
  - Logbook: `kekuatan_*`, `my_hopes`, `dominant_activities`, `personal_targets`,
    `plan_realisasi_log`, `rencana_kerja_tahunan` + `rencana_kerja_mingguan`, `prospek_items`.
  - `supervisory_comments` — komentar supervisi: satu per reviewer per section/record, dapat diedit penulisnya.

## Role & hak akses

| Kapabilitas | STAFF | BM | RCEO | ADMIN |
|---|:--:|:--:|:--:|:--:|
| Isi/ubah/hapus logbook sendiri | ✅ | ✅ | ❌ | ❌ |
| Lihat logbook Staff satu cabang | ❌ | ✅ | ✅ | ❌ |
| Lihat logbook semua cabang | ❌ | ❌ | ✅ | ❌ |
| Komentar supervisi | ❌ | ✅ cabang sendiri | ✅ semua | ❌ |
| Kelola user/role/assignment | ❌ | ❌ | ❌ | ✅ |
| Kelola Area/Branch | ❌ | ❌ | ❌ | ✅ |

Semua otorisasi ditegakkan **di server**; filter klien bukan batas keamanan.

## Routing halaman

| URL | Halaman | Role |
|---|---|---|
| `/login` | Login / setup admin | — |
| `/ringkasan` | Dashboard ringkasan | semua |
| `/profil` | Identitas pegawai | semua |
| `/logbook/kekuatan/:kategori` | Kekuatan (`hati`/`pikiran`/`fisik`) | STAFF, BM |
| `/logbook/my-hope`, `/logbook/dominan-activity`, `/logbook/target-personal`, `/logbook/plan-riil`, `/logbook/rencana-kerja` | Section logbook | STAFF, BM |
| `/logbook/prospek/:kategori` | 9 daftar prospek | STAFF, BM |
| `/manajemen` | Monitoring: area accordion + branch cards | BM, RCEO |
| `/manajemen/cabang/:branchId` | Detail cabang (BM + staff, angka kelengkapan) | BM, RCEO |
| `/manajemen/cabang/:branchId/pegawai/:employeeId` | Rekap & komentar (hanya lewat alur cabang → pegawai) | BM, RCEO |
| `/admin/pengguna` | Manajemen pengguna | ADMIN |
| `/admin/area-cabang` | Area & cabang | ADMIN |

Route guard mencegah role membuka halaman yang bukan haknya; API tetap menjadi batas keamanan.

## Monitoring Pegawai

Alurnya: **Monitoring → Detail Cabang → Rekap pegawai**.

- `/manajemen`: area ditampilkan sebagai section accordion (`Area : ...`) berisi branch cards.
  - Filter minimal: pencarian nama/NIP + status kelengkapan.
  - Angka rata-rata berwarna (merah <50%, oranye 50–79%, hijau ≥80%); tanpa progress bar.
  - Branch card memiliki hover/elevation dan membuka halaman cabang.
- `/manajemen/cabang/:branchId`: overview cabang berisi BM + staff, kelengkapan berwarna, section yang belum diisi, dan tombol Rekap.
- `/manajemen/cabang/:branchId/pegawai/:employeeId`: Rekap & komentar **tanpa dropdown pegawai**.
  - Hanya bisa dibuka setelah memilih pegawai dari halaman cabang (guard sessionStorage per tab).
  - Refresh tetap aman; akses URL langsung dialihkan ke `/manajemen`.
  - Route lama `/manajemen/rekap?employee=` dialihkan ke `/manajemen`.
- RCEO melihat semua area/cabang; BM hanya cabangnya sendiri.
- Cabang kosong tetap tampil (data dari `/api/monitoring/org`).

## Production

Lihat [PRODUCTION-CHECKLIST.md](./PRODUCTION-CHECKLIST.md) sebelum deploy. Fitur **Catatan Section** saat ini dinonaktifkan melalui `VITE_ENABLE_SECTION_COMMENTS=false`; tanyakan ke client sebelum production.

## Setup

```bash
# 1. Siapkan PostgreSQL
createdb logbook

# 2. Konfigurasi
cp .env.example .env.local
#    isi DATABASE_URL, LOGBOOK_SESSION_SECRET, LOGBOOK_SETUP_NIP/TOKEN

# 3. Dependensi
npm install --include=dev

# 4. Migrasi + seed demo
npm run db:migrate
npm run db:seed

# 5. Jalankan API + web
npm run dev:all          # API :4000 + Vite :5173
# atau dua terminal:
npm run dev:api
npm run dev
```

Akun demo dari `db:seed`:

| Role | NIP | Password |
|---|---|---|
| ADMIN | `00000000` (atau `LOGBOOK_SETUP_NIP`) | `admin12345` |
| RCEO | `20260301` | `rceo12345` |
| BM | `20260201` | `bm12345` |
| STAFF | `20260101` / `20260102` | `staff12345` |

> Di produksi ganti password demo dan isi `LOGBOOK_SESSION_SECRET`.

## Migrasi data lama (Google Sheets)

Data lama diimpor sekali, lalu aplikasi **tidak lagi memakai Google Sheets**.

```bash
# Dari file export JSON (hasil backup / GET /api/sheets/read)
node server/scripts/migrateSheetsToPg.cjs ./backup.json --reset

# Atau langsung dari Sheets (butuh GOOGLE_* di .env.local)
npm run db:migrate-sheets -- --reset
```

Script memetakan `roleLevel` lama → role baru (1→STAFF, 2→BM, 3→RCEO/ADMIN berdasarkan jabatan),
menangani NIP duplikat, dan mencetak ringkasan + anomali. **Backup spreadsheet sebelum migrasi.**

Setelah migrasi berhasil, kode Sheets tidak lagi dipakai aplikasi (sisa utilitas migrasi dapat dihapus).

## Endpoint utama

- `GET /api/auth/status`, `POST /api/auth/login|logout|setup`, `GET /api/auth/me`
- `GET /api/snapshot` — data ter-scope sesuai role (bentuk `AppDatabase`)
- `PATCH /api/me` — ubah profil
- `POST|DELETE /api/logbook/*` — CRUD logbook (STAFF/BM, kepemilikan dicek)
- `GET /api/monitoring/employees`, `GET /api/monitoring/employees/:id/logbook` (BM/RCEO)
- `GET /api/monitoring/org` — pohon Area → Cabang ter-scope (termasuk cabang kosong dan BM) untuk halaman Monitoring
- `GET|POST /api/comments` — komentar supervisi (BM/RCEO)
- `GET|POST /api/branch-comments` — catatan general RCEO per cabang (RCEO menulis; STAFF/BM cabang terkait membaca)
- `GET|POST|PATCH /api/admin/users`, `/api/admin/areas`, `/api/admin/branches` (ADMIN)
- `GET /api/health`

## Catatan RCEO per Cabang

- RCEO menulis catatan general di `/manajemen/cabang/:branchId`.
- Catatan berlaku untuk seluruh STAFF dan BM di cabang tersebut; hanya RCEO yang dapat menulis/mengubah.
- Tampil sebagai card **“Catatan RCEO untuk Cabang …”** di **Ringkasan** milik STAFF/BM.
- BM juga melihat catatan read-only di halaman cabang.
- Data disimpan di tabel `branch_comments`; satu reviewer satu catatan per cabang (upsert).

## Pengujian

```bash
npm test                 # Vitest (frontend) + node:test (server, DB logbook_test)
npm run test:server      # integrasi RBAC/scope/komentar terhadap PostgreSQL
npx tsc -b --force       # typecheck strict
npm run build            # typecheck + Vite production build
```

Test server membuat/mengosongkan database `logbook_test` otomatis.

## Catatan produksi

- Rate limiter masih in-memory per-proses; multi-proses/gateway sebaiknya memakai Redis.
- Header keamanan/CSP diterapkan oleh server Express dan Vite; reverse proxy produksi wajib konsisten.
- Session cookie: HMAC httpOnly `SameSite=Strict`, TTL 8 jam; role selalu dibaca ulang dari DB.
- Password di-hash **scrypt** (`scrypt$1$salt$key`); hash SHA-256 legacy diterima sekali lalu di-upgrade saat login.
