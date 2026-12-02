import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppDatabase, EMPTY_DATABASE, UserAccount } from '../types/logbook';
import { KekuatanPage } from './KekuatanPage';

const staff: UserAccount = {
  id: 1,
  nip: '20260101',
  passwordHash: '',
  nama: 'Ahmad Fauzi',
  jabatan: 'Relationship Manager',
  role: 'STAFF',
  roleLabel: 'Staff',
  active: true,
  branch_id: 1,
  area_id: 1,
  branch_name: 'KC Banda Aceh',
  area_name: 'Kota Banda Aceh',
  kc_kcp: 'KC Banda Aceh',
  semboyan_cabang: '',
};

const bm: UserAccount = { ...staff, id: 2, nip: '20260201', nama: 'Siti Rahmawati', role: 'BM', roleLabel: 'BM' };
const rceo: UserAccount = {
  ...staff,
  id: 3,
  nip: '20260301',
  nama: 'Imsak Ramadhan',
  role: 'RCEO',
  roleLabel: 'RCEO',
  branch_id: null,
};

const database: AppDatabase = {
  ...EMPTY_DATABASE,
  users: [staff, bm, rceo],
  kekuatanMaster: [
    { id: 1, kategori: 'HATI', nomor_urut: 1, deskripsi: 'Shalat lima waktu', memiliki_target: true },
    { id: 2, kategori: 'HATI', nomor_urut: 2, deskripsi: 'Baca Al Quran', memiliki_target: true },
  ],
  kekuatanRealisasi: [
    { id: 10, employee_id: 1, master_id: 1, periode_start: '2026-10-01', periode_finish: '2026-12-31', target: '100%', realisasi: '90%' },
  ],
  kekuatanTanggapan: [
    { id: 1, kekuatan_realisasi_id: 10, responder_id: 2, isi: 'Alhamdulillah progres baik', created_at: '2026-10-05T09:15:00.000Z' },
    { id: 2, kekuatan_realisasi_id: 10, responder_id: 3, isi: 'Catatan atasan sudah tepat', created_at: '2026-10-06T09:15:00.000Z' },
  ],
};

const state = vi.hoisted(() => ({
  can: vi.fn(),
  refresh: vi.fn(),
  currentUser: null as unknown as UserAccount,
}));

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ currentUser: state.currentUser, can: state.can }),
}));

vi.mock('../context/DatabaseContext', () => ({
  useDatabase: () => ({ db: database, refresh: state.refresh, loading: false, error: null }),
}));

vi.mock('../context/ToastContext', () => ({
  useToast: () => ({ success: vi.fn(), error: vi.fn(), showToast: vi.fn() }),
}));

describe('KekuatanPage — tanggapan supervisi sesuai role', () => {
  beforeEach(() => {
    state.can.mockReset();
    state.can.mockReturnValue(true);
    state.currentUser = staff;
  });

  it('menampilkan tanggapan BM dan RCEO sebagai teks read-only untuk STAFF', () => {
    render(<KekuatanPage kategori="HATI" />);

    expect(screen.getByText('Tanggapan BM')).toBeTruthy();
    expect(screen.getByText('Tanggapan RCEO')).toBeTruthy();
    expect(screen.getByText(/Alhamdulillah progres baik/)).toBeTruthy();
    expect(screen.getByText(/Catatan atasan sudah tepat/)).toBeTruthy();
    expect(screen.getByText(/read-only bagi pegawai/)).toBeTruthy();
  });

  it('tidak menampilkan kolom Tanggapan BM pada logbook milik BM', () => {
    state.currentUser = bm;
    render(<KekuatanPage kategori="HATI" />);

    expect(screen.queryByText('Tanggapan BM')).toBeNull();
    expect(screen.getByText('Tanggapan RCEO')).toBeTruthy();
  });

  it('tidak menyediakan kontrol mengirim tanggapan di halaman pegawai', () => {
    render(<KekuatanPage kategori="HATI" />);

    expect(screen.queryByRole('button', { name: /Kirim Tanggapan/ })).toBeNull();
    expect(screen.queryByPlaceholderText(/Tulis tanggapan/)).toBeNull();
  });
});
