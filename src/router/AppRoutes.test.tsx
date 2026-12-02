import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './AppRoutes';
import { EMPTY_DATABASE, UserAccount } from '../types/logbook';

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

const state = vi.hoisted(() => ({
  currentUser: null as unknown as UserAccount,
  isLoading: false,
}));

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    currentUser: state.currentUser,
    isLoading: state.isLoading,
    hasRole: (...roles: string[]) => roles.includes(state.currentUser?.role ?? ''),
    can: () => true,
    logout: vi.fn(),
    setCurrentUser: vi.fn(),
    login: vi.fn(),
    setupAdmin: vi.fn(),
    needsSetup: false,
  }),
}));

vi.mock('../context/DatabaseContext', () => ({
  useDatabase: () => ({
    db: EMPTY_DATABASE,
    loading: false,
    error: null,
    refresh: vi.fn(),
  }),
}));

vi.mock('../context/ThemeContext', () => ({
  useTheme: () => ({
    theme: 'light',
    accent: 'bsi',
    setTheme: vi.fn(),
    setAccent: vi.fn(),
  }),
}));

vi.mock('../context/ToastContext', () => ({
  useToast: () => ({ success: vi.fn(), error: vi.fn(), showToast: vi.fn() }),
}));

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>
  );
}

describe('AppRoutes', () => {
  beforeEach(() => {
    state.currentUser = staff;
    state.isLoading = false;
  });

  it('merender dashboard pada /ringkasan', () => {
    renderAt('/ringkasan');
    expect(screen.getByText(/Assalamu/)).toBeTruthy();
  });

  it('membuka halaman kekuatan langsung dari URL', () => {
    renderAt('/logbook/kekuatan/hati');
    expect(screen.getByRole('heading', { name: 'Kekuatan Hati' })).toBeTruthy();
  });

  it('mengalihkan RCEO dari halaman logbook ke ringkasan', () => {
    state.currentUser = { ...staff, id: 2, nip: '20260301', role: 'RCEO', roleLabel: 'RCEO', branch_id: null };
    renderAt('/logbook/kekuatan/hati');
    expect(screen.queryByRole('heading', { name: 'Kekuatan Hati' })).toBeNull();
    expect(screen.getByText(/Assalamu/)).toBeTruthy();
  });

  it('menampilkan halaman 404 untuk path tidak dikenal', () => {
    renderAt('/tidak-ada');
    expect(screen.getByText('Halaman tidak ditemukan')).toBeTruthy();
  });
});
