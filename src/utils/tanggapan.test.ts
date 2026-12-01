import { describe, expect, it } from 'vitest';
import { KekuatanTanggapan, UserAccount } from '../types/logbook';
import {
  TANGGAPAN_MAX_LENGTH,
  countTanggapanByRole,
  formatTanggapanDate,
  indexTanggapanByRecord,
  latestTanggapanForRole,
  responderName,
  responderRole,
  sortTanggapanAsc,
  validateTanggapanInput,
} from './tanggapan';

const item = (
  id: number,
  kekuatan_realisasi_id: number,
  responder_id: number,
  created_at: string,
  isi = `Tanggapan ${id}`
): KekuatanTanggapan => ({ id, kekuatan_realisasi_id, responder_id, isi, created_at });

const user = (id: number, nama: string, role: UserAccount['role']): UserAccount => ({
  id,
  nip: String(id),
  passwordHash: '',
  nama,
  jabatan: role,
  role,
  roleLabel: role,
  active: true,
  branch_id: role === 'RCEO' || role === 'ADMIN' ? null : 1,
  area_id: 1,
  branch_name: 'KC Banda Aceh',
  area_name: 'Kota Banda Aceh',
  kc_kcp: 'KC Banda Aceh',
  semboyan_cabang: '',
});

const users: UserAccount[] = [
  user(1, 'Ahmad', 'STAFF'),
  user(2, 'Siti', 'BM'),
  user(3, 'Imsak', 'RCEO'),
];

describe('sortTanggapanAsc', () => {
  it('mengurutkan berdasarkan created_at lalu id tanpa memutasi input', () => {
    const input = [
      item(3, 1, 2, '2026-10-06T02:30:00.000Z'),
      item(1, 1, 2, '2026-10-05T09:15:00.000Z'),
      item(2, 1, 2, '2026-10-05T09:15:00.000Z'),
    ];
    const result = sortTanggapanAsc(input);
    expect(result.map((t) => t.id)).toEqual([1, 2, 3]);
    expect(input.map((t) => t.id)).toEqual([3, 1, 2]);
  });
});

describe('indexTanggapanByRecord', () => {
  it('mengelompokkan per record dan mengurutkan tiap grup', () => {
    const map = indexTanggapanByRecord([
      item(5, 2, 2, '2026-10-07T00:00:00.000Z'),
      item(2, 1, 2, '2026-10-05T09:15:00.000Z'),
      item(1, 1, 3, '2026-10-05T08:00:00.000Z'),
    ]);

    expect([...map.keys()]).toEqual([2, 1]);
    expect(map.get(1)?.map((t) => t.id)).toEqual([1, 2]);
    expect(map.get(2)?.map((t) => t.id)).toEqual([5]);
  });
});

describe('validateTanggapanInput', () => {
  it('menolak string kosong atau hanya spasi', () => {
    expect(validateTanggapanInput('   ').ok).toBe(false);
  });

  it('menolak melebihi batas panjang', () => {
    const result = validateTanggapanInput('a'.repeat(TANGGAPAN_MAX_LENGTH + 1));
    expect(result.ok).toBe(false);
    expect(result.message).toContain(String(TANGGAPAN_MAX_LENGTH));
  });

  it('menerima isi tanggapan yang valid', () => {
    expect(validateTanggapanInput('  Sudah baik  ').ok).toBe(true);
  });
});

describe('latestTanggapanForRole / countTanggapanByRole', () => {
  const items = [
    item(1, 1, 2, '2026-10-05T09:00:00.000Z'),
    item(2, 1, 3, '2026-10-06T09:00:00.000Z'),
    item(3, 1, 2, '2026-10-07T09:00:00.000Z'),
  ];

  it('mengambil tanggapan terakhir per role', () => {
    expect(latestTanggapanForRole(items, users, 'BM')?.id).toBe(3);
    expect(latestTanggapanForRole(items, users, 'RCEO')?.id).toBe(2);
  });

  it('mengembalikan null jika tidak ada responder pada role tersebut', () => {
    expect(latestTanggapanForRole(items, users, 'STAFF')).toBeNull();
  });

  it('menghitung jumlah tanggapan per role', () => {
    expect(countTanggapanByRole(items, users, 'BM')).toBe(2);
    expect(countTanggapanByRole(items, users, 'RCEO')).toBe(1);
  });
});

describe('responder helpers', () => {
  it('mengembalikan nama dan role responder', () => {
    expect(responderName(2, users)).toBe('Siti');
    expect(responderRole(3, users)).toBe('RCEO');
  });

  it('memakai label netral untuk responder yang sudah tidak ada', () => {
    expect(responderName(99, users)).toBe('Pengguna tidak dikenal');
    expect(responderRole(99, users)).toBeNull();
  });
});

describe('formatTanggapanDate', () => {
  it('mengembalikan tanda hubung untuk nilai kosong', () => {
    expect(formatTanggapanDate('')).toBe('-');
  });

  it('memotong string tanggal yang tidak valid', () => {
    expect(formatTanggapanDate('not-a-date')).toBe('not-a-date');
  });

  it('memformat tanggal ISO menjadi tanggal lokal', () => {
    expect(formatTanggapanDate('2026-10-05T09:15:00.000Z')).toMatch(/2026/);
  });
});
