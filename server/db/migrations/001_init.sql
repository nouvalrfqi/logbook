-- ============================================================================
-- Digital Employee Logbook — PostgreSQL schema
-- ============================================================================

CREATE TYPE user_role AS ENUM ('STAFF', 'BM', 'RCEO', 'ADMIN');
CREATE TYPE logbook_section AS ENUM (
  'KEKUATAN', 'MY_HOPE', 'DOMINANT_ACTIVITY', 'PERSONAL_TARGET',
  'PLAN_RIIL', 'RENCANA_KERJA', 'PROSPEK'
);
CREATE TYPE prospek_kategori AS ENUM (
  'perorangan', 'gedung', 'instansi', 'koperasi', 'masjid',
  'perumahan', 'perusahaan', 'pusat_bisnis', 'sekolah'
);

-- Organisasi ----------------------------------------------------------------
CREATE TABLE areas (
  id         BIGSERIAL PRIMARY KEY,
  name       TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE branches (
  id         BIGSERIAL PRIMARY KEY,
  area_id    BIGINT NOT NULL REFERENCES areas(id) ON DELETE RESTRICT,
  name       TEXT NOT NULL,
  code       TEXT UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (area_id, name)
);

-- Akun ----------------------------------------------------------------------
CREATE TABLE users (
  id              BIGSERIAL PRIMARY KEY,
  nip             TEXT NOT NULL UNIQUE,
  nama            TEXT NOT NULL,
  jabatan         TEXT,
  password_hash   TEXT NOT NULL DEFAULT '',
  role            user_role NOT NULL,
  active          BOOLEAN NOT NULL DEFAULT TRUE,
  branch_id       BIGINT REFERENCES branches(id) ON DELETE SET NULL,
  semboyan_cabang TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_staff_bm_branch CHECK (role NOT IN ('STAFF', 'BM') OR branch_id IS NOT NULL)
);

CREATE INDEX idx_users_branch ON users(branch_id);
CREATE INDEX idx_users_role ON users(role);

-- Master kekuatan -----------------------------------------------------------
CREATE TABLE kekuatan_master (
  id              SERIAL PRIMARY KEY,
  kategori        VARCHAR(20) NOT NULL CHECK (kategori IN ('HATI', 'PIKIRAN', 'FISIK')),
  nomor_urut      SMALLINT NOT NULL,
  deskripsi       TEXT NOT NULL,
  memiliki_target BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (kategori, nomor_urut)
);

-- Logbook pribadi -----------------------------------------------------------
CREATE TABLE kekuatan_realisasi (
  id              BIGSERIAL PRIMARY KEY,
  employee_id     BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  master_id       INT NOT NULL REFERENCES kekuatan_master(id) ON DELETE RESTRICT,
  periode_start   DATE NOT NULL,
  periode_finish  DATE NOT NULL,
  target          TEXT,
  realisasi       TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_kekuatan_periode CHECK (periode_finish >= periode_start)
);

CREATE TABLE my_hopes (
  id          BIGSERIAL PRIMARY KEY,
  employee_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  judul       TEXT,
  isi_harapan TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE dominant_activities (
  id             BIGSERIAL PRIMARY KEY,
  employee_id    BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nomor_urut     INT,
  aktivitas      TEXT NOT NULL,
  periode_start  DATE NOT NULL,
  periode_finish DATE NOT NULL,
  realisasi      TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_dominant_periode CHECK (periode_finish >= periode_start)
);

CREATE TABLE personal_targets (
  id              BIGSERIAL PRIMARY KEY,
  employee_id     BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  periode_start   DATE NOT NULL,
  periode_finish  DATE NOT NULL,
  target_personal TEXT NOT NULL,
  review_evaluasi TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_target_periode CHECK (periode_finish >= periode_start)
);

CREATE TABLE plan_realisasi_log (
  id              BIGSERIAL PRIMARY KEY,
  employee_id     BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tipe_periode    VARCHAR(10) NOT NULL CHECK (tipe_periode IN ('HARI', 'MINGGU', 'BULAN')),
  tanggal_periode DATE NOT NULL,
  plan_rencana    TEXT,
  riil_realisasi  TEXT,
  konseling       TEXT,
  komitmen        TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE rencana_kerja_tahunan (
  id          BIGSERIAL PRIMARY KEY,
  employee_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tahun       SMALLINT NOT NULL,
  nomor_urut  SMALLINT NOT NULL,
  program     TEXT NOT NULL,
  keterangan  TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (employee_id, tahun, nomor_urut)
);

CREATE TABLE rencana_kerja_mingguan (
  id               BIGSERIAL PRIMARY KEY,
  rencana_kerja_id BIGINT NOT NULL REFERENCES rencana_kerja_tahunan(id) ON DELETE CASCADE,
  bulan            SMALLINT NOT NULL CHECK (bulan BETWEEN 1 AND 12),
  minggu           SMALLINT NOT NULL CHECK (minggu BETWEEN 1 AND 4),
  kode             CHAR(1) NOT NULL CHECK (kode IN ('P', 'R')),
  checked          BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (rencana_kerja_id, bulan, minggu, kode)
);

-- Prospek (satu tabel untuk 9 kategori) -------------------------------------
CREATE TABLE prospek_items (
  id                    BIGSERIAL PRIMARY KEY,
  employee_id           BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kategori              prospek_kategori NOT NULL,
  nama                  TEXT NOT NULL,
  jumlah                INT,
  alamat                TEXT,
  wilayah               TEXT,
  kota                  TEXT,
  kontak_person         TEXT,
  no_hp_kantor          TEXT,
  no_fax                TEXT,
  alamat_email          TEXT,
  potensi               TEXT,
  marketing_pic_user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  marketing_pic_name    TEXT,
  tanggal_kunjungan     DATE,
  keterangan_kunjungan  TEXT,
  monitoring_rutin      TEXT,
  keterangan_umum       TEXT,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Komentar supervisi ---------------------------------------------------------
CREATE TABLE supervisory_comments (
  id          BIGSERIAL PRIMARY KEY,
  employee_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reviewer_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  section     logbook_section NOT NULL,
  record_id   BIGINT,
  body        TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_comment_body CHECK (length(trim(body)) > 0)
);

-- Indexes -------------------------------------------------------------------
CREATE INDEX idx_kekuatan_realisasi_emp ON kekuatan_realisasi(employee_id, periode_start);
CREATE INDEX idx_my_hopes_emp ON my_hopes(employee_id);
CREATE INDEX idx_dominant_activities_emp ON dominant_activities(employee_id, periode_start);
CREATE INDEX idx_personal_targets_emp ON personal_targets(employee_id, periode_start);
CREATE INDEX idx_plan_realisasi_emp ON plan_realisasi_log(employee_id, tanggal_periode DESC);
CREATE INDEX idx_rencana_kerja_emp ON rencana_kerja_tahunan(employee_id, tahun);
CREATE INDEX idx_prospek_emp ON prospek_items(employee_id, kategori, kota);
CREATE INDEX idx_comments_record ON supervisory_comments(section, record_id, created_at);
CREATE INDEX idx_comments_owner ON supervisory_comments(employee_id, created_at);
CREATE INDEX idx_comments_reviewer ON supervisory_comments(reviewer_id);
