import { KekuatanTanggapan, Role, UserAccount } from '../types/logbook';

export const TANGGAPAN_MAX_LENGTH = 2000;

/** Urutkan tanggapan lama -> baru (created_at lalu id). */
export function sortTanggapanAsc(items: KekuatanTanggapan[]): KekuatanTanggapan[] {
  return [...items].sort((a, b) => {
    const byDate = String(a.created_at).localeCompare(String(b.created_at));
    return byDate !== 0 ? byDate : a.id - b.id;
  });
}

/** Kelompokkan tanggapan per `kekuatan_realisasi_id`, sudah terurut naik. */
export function indexTanggapanByRecord(
  items: KekuatanTanggapan[]
): Map<number, KekuatanTanggapan[]> {
  const map = new Map<number, KekuatanTanggapan[]>();

  items.forEach((item) => {
    const list = map.get(item.kekuatan_realisasi_id) ?? [];
    list.push(item);
    map.set(item.kekuatan_realisasi_id, list);
  });

  map.forEach((list, key) => {
    map.set(key, sortTanggapanAsc(list));
  });

  return map;
}

export interface TanggapanValidation {
  ok: boolean;
  message?: string;
}

export function validateTanggapanInput(isi: string): TanggapanValidation {
  const trimmed = (isi ?? '').trim();
  if (!trimmed) return { ok: false, message: 'Tanggapan tidak boleh kosong.' };
  if (trimmed.length > TANGGAPAN_MAX_LENGTH) {
    return { ok: false, message: `Tanggapan maksimal ${TANGGAPAN_MAX_LENGTH} karakter.` };
  }
  return { ok: true };
}

/** Tanggapan terbaru dari responder dengan role tertentu. */
export function latestTanggapanForRole(
  items: KekuatanTanggapan[],
  users: UserAccount[],
  role: Role
): KekuatanTanggapan | null {
  const sorted = sortTanggapanAsc(items);
  for (let index = sorted.length - 1; index >= 0; index -= 1) {
    const responder = users.find((user) => user.id === sorted[index].responder_id);
    if (responder?.role === role) return sorted[index];
  }
  return null;
}

export function countTanggapanByRole(
  items: KekuatanTanggapan[],
  users: UserAccount[],
  role: Role
): number {
  return items.reduce((count, item) => {
    const responder = users.find((user) => user.id === item.responder_id);
    return responder?.role === role ? count + 1 : count;
  }, 0);
}

export function responderName(responderId: number, users: UserAccount[]): string {
  return users.find((user) => user.id === responderId)?.nama ?? 'Pengguna tidak dikenal';
}

export function responderRole(responderId: number, users: UserAccount[]): Role | null {
  return users.find((user) => user.id === responderId)?.role ?? null;
}

export function formatTanggapanDate(value: string): string {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value).slice(0, 10);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
