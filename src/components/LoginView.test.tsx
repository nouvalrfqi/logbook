import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginView } from './LoginView';

const state = vi.hoisted(() => ({
  login: vi.fn(),
  setupAdmin: vi.fn(),
  isLoading: false,
  needsSetup: false,
}));

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    login: state.login,
    setupAdmin: state.setupAdmin,
    isLoading: state.isLoading,
    needsSetup: state.needsSetup,
  }),
}));

vi.mock('../context/ThemeContext', () => ({
  useTheme: () => ({
    theme: 'light',
    setTheme: vi.fn(),
    accent: 'bsi',
    setAccent: vi.fn(),
  }),
}));

describe('LoginView', () => {
  beforeEach(() => {
    state.login.mockReset();
    state.setupAdmin.mockReset();
    state.isLoading = false;
    state.needsSetup = false;
    state.login.mockResolvedValue({ ok: false, message: 'Gagal login' });
    state.setupAdmin.mockResolvedValue({ ok: true });
  });

  it('menyembunyikan login cepat demo secara default', () => {
    render(<LoginView />);

    expect(screen.queryByText(/Login Cepat Demo/)).toBeNull();
    expect(screen.getByPlaceholderText('Masukkan password')).toBeTruthy();
  });

  it('tetap memakai input password asli pada form login', () => {
    render(<LoginView />);

    expect(screen.getByPlaceholderText('Masukkan password')).toHaveProperty('type', 'password');
  });

  it('menampilkan setup admin sekali pakai ketika belum ada admin aktif', () => {
    state.needsSetup = true;
    render(<LoginView />);

    expect(screen.getByText(/Setup Admin Awal/)).toBeTruthy();
    expect(screen.getByPlaceholderText('Password setup admin')).toHaveProperty('type', 'password');
    expect(screen.getByPlaceholderText('Token setup dari server')).toHaveProperty('type', 'password');
  });

  it('mengirim setup admin ke server tanpa menampilkan password default', async () => {
    state.needsSetup = true;
    const user = userEvent.setup();
    render(<LoginView />);

    await user.type(screen.getByPlaceholderText('NIP Admin'), '20260301');
    await user.type(screen.getByPlaceholderText('Password setup admin'), 'password-baru-kuat');
    await user.type(screen.getByPlaceholderText('Token setup dari server'), 'token-setup-rahasia');
    await user.click(screen.getByRole('button', { name: /Buat Admin & Masuk/ }));

    await waitFor(() =>
      expect(state.setupAdmin).toHaveBeenCalledWith(
        '20260301',
        'password-baru-kuat',
        'token-setup-rahasia'
      )
    );
  });
});
