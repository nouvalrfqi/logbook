import { EmployeeLogbook } from '../../services/monitoringService';
import {
  KekuatanKategori,
  LogbookSection,
  Role,
  SupervisoryComment,
} from '../../types/logbook';

export type RecapData = EmployeeLogbook['data'];

export const KATEGORI_ORDER: KekuatanKategori[] = ['HATI', 'PIKIRAN', 'FISIK'];

export const KATEGORI_LABEL: Record<KekuatanKategori, string> = {
  HATI: 'Kekuatan Hati',
  PIKIRAN: 'Kekuatan Pikiran',
  FISIK: 'Kekuatan Fisik',
};

export const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

export function commentsFor(
  comments: SupervisoryComment[],
  section: LogbookSection,
  recordId: number | null
): SupervisoryComment[] {
  return comments.filter(
    (comment) =>
      comment.section === section && (comment.record_id ?? null) === (recordId ?? null)
  );
}

export function latestForRole(
  items: SupervisoryComment[],
  role: Role
): SupervisoryComment | null {
  const filtered = items
    .filter((comment) => comment.reviewer_role === role)
    .sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id - b.id);
  return filtered.length > 0 ? filtered[filtered.length - 1] : null;
}

export function truncate(text: string, max = 70): string {
  const value = String(text || '').trim();
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1)}…`;
}

export function sectionCounts(data: RecapData) {
  return {
    kekuatan: data.kekuatanRealisasi.length,
    myHope: data.myHopes.length,
    dominant: data.dominantActivities.length,
    target: data.personalTargets.length,
    plan: data.planRealisasiLogs.length,
    rencana: data.rencanaKerjaTahunan.length,
    prospek: data.prospekItems.length,
  };
}

export function completeness(data: RecapData) {
  const counts = sectionCounts(data);
  const flags = [
    counts.kekuatan > 0,
    counts.myHope > 0,
    counts.dominant > 0,
    counts.target > 0,
    counts.plan > 0,
    counts.rencana > 0,
    counts.prospek > 0,
  ];
  const total = flags.length;
  const filled = flags.filter(Boolean).length;
  return { filled, total, percent: Math.round((filled / total) * 100) };
}

export function totalRecords(data: RecapData): number {
  const counts = sectionCounts(data);
  return (
    counts.kekuatan +
    counts.myHope +
    counts.dominant +
    counts.target +
    counts.plan +
    counts.rencana +
    counts.prospek
  );
}
