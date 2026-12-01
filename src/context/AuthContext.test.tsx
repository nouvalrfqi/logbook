import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import { UserAccount } from '../types/logbook';

const rceoUser: UserAccount = {
  id: 3,
  nip: '20260301',
  passwordHash: '',
  nama: 'Imsak Ramadhan',
  jabatan: 'RCEO RO 1 Aceh',
  role: 'RCEO',
  roleLabel: 'RCEO',
  active: true,
  branch_id: null,
  area_id: null,
  branch_name: '',
  area_name: '',
  kc_kcp: '-',
  semboyan_cabang: '',
};

const jsonResponse = (json: unknown, status = 200): Response =>
  ({ ok: status >= 200 && status < 300, status, json: async () => json }) as Response;

const fetchMock = vi.fn();

describe('AuthContext (server sessions)', () => {
  beforeEach(() => {
    localStorage.clear();
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockImplementation((url: string) => {
      if (String(url).includes('/api/auth/me')) {
        return Promise.resolve(jsonResponse({ status: 'error' }, 401));
      }
      if (String(url).includes('/api/auth/status')) {
        return Promise.resolve(jsonResponse({ status: 'ok', needsSetup: false }));
      }
      return Promise.resolve(jsonResponse({ status: 'ok' }));
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('mengambil sesi dari server saat mount dan mengekspos role', async () => {
    fetchMock.mockImplementation((url: string) => {
      if (String(url).includes('/api/auth/me')) {
        return Promise.resolve(jsonResponse({ status: 'ok', user: rceoUser }));
      }
      return Promise.resolve(jsonResponse({ status: 'ok', needsSetup: false }));
    });

    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

    await waitFor(() => expect(result.current.currentUser?.nip).toBe('20260301'));
    expect(result.current.hasRole('RCEO')).toBe(true);
    expect(result.current.hasRole('STAFF')).toBe(false);
    expect(result.current.can('monitoring.read')).toBe(true);
    expect(result.current.can('logbook.write')).toBe(false);
  });

  it('menolak kredensial yang ditolak server', async () => {
    fetchMock.mockImplementation((url: string) => {
      if (String(url).includes('/api/auth/login')) {
        return Promise.resolve(
          jsonResponse({ status: 'error', message: 'NIP atau password tidak valid.' }, 401)
        );
      }
      return Promise.resolve(jsonResponse({ status: 'error' }, 401));
    });

    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    const rejected = await result.current.login('20260301', '123');
    expect(rejected.ok).toBe(false);
    expect(result.current.currentUser).toBeNull();
  });

  it('menyimpan sesi di state (bukan localStorage) setelah login berhasil', async () => {
    fetchMock.mockImplementation((url: string) => {
      if (String(url).includes('/api/auth/login')) {
        return Promise.resolve(jsonResponse({ status: 'ok', user: rceoUser }));
      }
      return Promise.resolve(jsonResponse({ status: 'error' }, 401));
    });

    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    const accepted = await result.current.login('20260301', 'strong-password');
    expect(accepted.ok).toBe(true);
    await waitFor(() => expect(result.current.currentUser?.nip).toBe('20260301'));
    expect(localStorage.getItem('bsi_logbook_session_user_id')).toBeNull();
  });
});
