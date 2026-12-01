import type { NavPageId } from '../components/Sidebar';
import { ProspekKategori } from '../types/logbook';

const PROSPEK_KATEGORI: ProspekKategori[] = [
  'perorangan',
  'gedung',
  'instansi',
  'koperasi',
  'masjid',
  'perumahan',
  'perusahaan',
  'pusat_bisnis',
  'sekolah',
];

const PROSPEK_PAGE: Record<ProspekKategori, NavPageId> = {
  perorangan: 'prospek-perorangan',
  gedung: 'prospek-gedung',
  instansi: 'prospek-instansi',
  koperasi: 'prospek-koperasi',
  masjid: 'prospek-masjid',
  perumahan: 'prospek-perumahan',
  perusahaan: 'prospek-perusahaan',
  pusat_bisnis: 'prospek-pusat_bisnis',
  sekolah: 'prospek-sekolah',
};

export function pageToPath(page: NavPageId): string {
  switch (page) {
    case 'dashboard':
      return '/ringkasan';
    case 'profil':
      return '/profil';
    case 'kekuatan-hati':
      return '/logbook/kekuatan/hati';
    case 'kekuatan-pikiran':
      return '/logbook/kekuatan/pikiran';
    case 'kekuatan-fisik':
      return '/logbook/kekuatan/fisik';
    case 'my-hope':
      return '/logbook/my-hope';
    case 'dominan-activity':
      return '/logbook/dominan-activity';
    case 'target-personal':
      return '/logbook/target-personal';
    case 'plan-riil':
      return '/logbook/plan-riil';
    case 'rencana-kerja':
      return '/logbook/rencana-kerja';
    case 'monitoring':
      return '/manajemen';
    case 'rekap-laporan':
      return '/manajemen/rekap';
    case 'admin-users':
      return '/admin/pengguna';
    case 'org-management':
      return '/admin/area-cabang';
    default: {
      const kategori = String(page).replace('prospek-', '');
      if ((PROSPEK_KATEGORI as string[]).includes(kategori)) {
        return `/logbook/prospek/${kategori}`;
      }
      return '/ringkasan';
    }
  }
}

export function pathToPageId(pathname: string): NavPageId {
  const path = pathname.replace(/\/+$/, '') || '/';

  switch (path) {
    case '/ringkasan':
      return 'dashboard';
    case '/profil':
      return 'profil';
    case '/logbook/my-hope':
      return 'my-hope';
    case '/logbook/dominan-activity':
      return 'dominan-activity';
    case '/logbook/target-personal':
      return 'target-personal';
    case '/logbook/plan-riil':
      return 'plan-riil';
    case '/logbook/rencana-kerja':
      return 'rencana-kerja';
    case '/manajemen':
      return 'monitoring';
    case '/manajemen/rekap':
      return 'rekap-laporan';
    case '/admin/pengguna':
      return 'admin-users';
    case '/admin/area-cabang':
      return 'org-management';
    default:
      break;
  }

  const kekuatan = path.match(/^\/logbook\/kekuatan\/(hati|pikiran|fisik)$/);
  if (kekuatan) {
    return `kekuatan-${kekuatan[1]}` as NavPageId;
  }

  const prospek = path.match(/^\/logbook\/prospek\/([a-z_]+)$/);
  if (prospek && (PROSPEK_KATEGORI as string[]).includes(prospek[1])) {
    return PROSPEK_PAGE[prospek[1] as ProspekKategori];
  }

  return 'dashboard';
}

export { PROSPEK_KATEGORI };
