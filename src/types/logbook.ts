export type GravityTheme = 'light' | 'dark' | 'light-hc' | 'dark-hc';
export type BrandAccent = 'gravity' | 'bsi';

/**
 * Empat role bisnis:
 * - STAFF : mengisi & mengelola logbook pribadi.
 * - BM    : Branch Manager — logbook pribadi + monitoring STAFF satu cabang.
 * - RCEO  : memantau seluruh cabang & memberi komentar supervisi.
 * - ADMIN : mengelola akun, role, Area/Branch. Tidak mengisi logbook.
 */
export type Role = 'STAFF' | 'BM' | 'RCEO' | 'ADMIN';

export interface UserAccount {
  id: number;
  nip: string;
  nama: string;
  jabatan: string;
  role: Role;
  roleLabel: string;
  active: boolean;
  branch_id: number | null;
  area_id: number | null;
  branch_name: string;
  area_name: string;
  /** Nama cabang untuk kompatibilitas tampilan. */
  kc_kcp: string;
  semboyan_cabang: string;
  passwordHash: string;
}

export interface Area {
  id: number;
  name: string;
}

export interface Branch {
  id: number;
  area_id: number;
  name: string;
  code: string;
  area_name: string;
}

export type KekuatanKategori = 'HATI' | 'PIKIRAN' | 'FISIK';

export interface KekuatanMaster {
  id: number;
  kategori: KekuatanKategori;
  nomor_urut: number;
  deskripsi: string;
  memiliki_target: boolean;
}

export interface KekuatanRealisasi {
  id: number;
  employee_id: number;
  master_id: number;
  periode_start: string;
  periode_finish: string;
  target: string;
  realisasi: string;
}

/** Proyeksi komentar supervisi pada section KEKUATAN (satu per reviewer, dapat diedit). */
export interface KekuatanTanggapan {
  id: number;
  kekuatan_realisasi_id: number;
  responder_id: number;
  isi: string;
  created_at: string;
}

export interface MyHope {
  id: number;
  employee_id: number;
  judul: string;
  isi_harapan: string;
  created_at: string;
}

export interface DominantActivity {
  id: number;
  employee_id: number;
  nomor_urut: number;
  aktivitas: string;
  periode_start: string;
  periode_finish: string;
  realisasi: string;
}

export interface PersonalTarget {
  id: number;
  employee_id: number;
  periode_start: string;
  periode_finish: string;
  target_personal: string;
  review_evaluasi: string;
}

export interface PlanRealisasiLog {
  id: number;
  employee_id: number;
  tipe_periode: 'HARI' | 'MINGGU' | 'BULAN';
  tanggal_periode: string;
  plan_rencana: string;
  riil_realisasi: string;
  konseling: string;
  komitmen: string;
}

export interface RencanaKerjaTahunan {
  id: number;
  employee_id: number;
  tahun: number;
  nomor_urut: number;
  program: string;
  keterangan: string;
  /** Key: "bulan-minggu-kode" e.g. "1-2-P" or "1-2-R" */
  grid: Record<string, boolean>;
}

export type ProspekKategori =
  | 'perorangan'
  | 'gedung'
  | 'instansi'
  | 'koperasi'
  | 'masjid'
  | 'perumahan'
  | 'perusahaan'
  | 'pusat_bisnis'
  | 'sekolah';

export interface ProspekItem {
  id: number;
  employee_id: number;
  kategori: ProspekKategori;
  nama: string;
  jumlah?: number;
  alamat: string;
  wilayah?: string;
  kota: string;
  kontak_person?: string;
  no_hp_kantor: string;
  no_fax?: string;
  alamat_email: string;
  potensi?: string;
  marketing_pic: string;
  tanggal_kunjungan: string;
  keterangan_kunjungan: string;
  monitoring_rutin: string;
  keterangan_umum: string;
}

export type LogbookSection =
  | 'KEKUATAN'
  | 'MY_HOPE'
  | 'DOMINANT_ACTIVITY'
  | 'PERSONAL_TARGET'
  | 'PLAN_RIIL'
  | 'RENCANA_KERJA'
  | 'PROSPEK';

export interface SupervisoryComment {
  id: number;
  employee_id: number;
  reviewer_id: number;
  section: LogbookSection;
  record_id: number | null;
  body: string;
  created_at: string;
  updated_at: string;
  /** True bila komentar pernah diedit setelah dibuat. */
  edited: boolean;
  reviewer_name: string;
  reviewer_role: Role | '';
}

export interface BranchComment {
  id: number;
  branch_id: number;
  reviewer_id: number;
  body: string;
  created_at: string;
  updated_at: string;
  edited: boolean;
  reviewer_name: string;
  reviewer_role: Role | '';
}

export interface MonitoringTarget {
  id: number;
  nama: string;
  nip: string;
  jabatan: string;
  role: Role;
  active: boolean;
  branch_id: number | null;
  branch_name: string;
  area_name: string;
  counts: {
    kekuatan: number;
    dominant: number;
    prospek: number;
    hope: number;
    target: number;
    rencana: number;
    plan: number;
  };
}

export interface MonitoringManager {
  id: number;
  nama: string;
  nip: string;
}

export interface MonitoringBranch {
  id: number;
  area_id: number;
  area_name: string;
  name: string;
  code: string;
  managers: MonitoringManager[];
}

export interface MonitoringArea {
  id: number;
  name: string;
  branches: MonitoringBranch[];
}

export interface AppDatabase {
  users: UserAccount[];
  areas: Area[];
  branches: Branch[];
  kekuatanMaster: KekuatanMaster[];
  kekuatanRealisasi: KekuatanRealisasi[];
  kekuatanTanggapan: KekuatanTanggapan[];
  comments: SupervisoryComment[];
  branchComments: BranchComment[];
  myHopes: MyHope[];
  dominantActivities: DominantActivity[];
  personalTargets: PersonalTarget[];
  planRealisasiLogs: PlanRealisasiLog[];
  rencanaKerjaTahunan: RencanaKerjaTahunan[];
  prospekItems: ProspekItem[];
  capabilities: string[];
}

export const EMPTY_DATABASE: AppDatabase = {
  users: [],
  areas: [],
  branches: [],
  kekuatanMaster: [],
  kekuatanRealisasi: [],
  kekuatanTanggapan: [],
  comments: [],
  branchComments: [],
  myHopes: [],
  dominantActivities: [],
  personalTargets: [],
  planRealisasiLogs: [],
  rencanaKerjaTahunan: [],
  prospekItems: [],
  capabilities: [],
};
