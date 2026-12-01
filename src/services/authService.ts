import { UserAccount } from '../types/logbook';
import { apiRequest, jsonBody, patchBody } from './api';

export interface AuthResult {
  ok: boolean;
  message?: string;
  user?: UserAccount;
}

interface MeResponse {
  status: string;
  user?: UserAccount;
}

interface StatusResponse {
  status: string;
  needsSetup?: boolean;
}

async function safe<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch {
    return null;
  }
}

export const authService = {
  async me(): Promise<AuthResult> {
    const json = await safe(apiRequest<MeResponse>('/api/auth/me'));
    if (!json || !json.user) return { ok: false };
    return { ok: true, user: json.user };
  },

  async status(): Promise<{ ok: boolean; needsSetup: boolean }> {
    const json = await safe(apiRequest<StatusResponse>('/api/auth/status'));
    return { ok: Boolean(json), needsSetup: Boolean(json?.needsSetup) };
  },

  async login(nip: string, password: string): Promise<AuthResult> {
    try {
      const json = await apiRequest<MeResponse>('/api/auth/login', jsonBody({ nip, password }));
      return { ok: Boolean(json.user), user: json.user };
    } catch (error) {
      return { ok: false, message: error instanceof Error ? error.message : 'Gagal login.' };
    }
  },

  async setup(nip: string, password: string, setupToken: string): Promise<AuthResult> {
    try {
      const json = await apiRequest<MeResponse>(
        '/api/auth/setup',
        jsonBody({ nip, password, setupToken })
      );
      return { ok: Boolean(json.user), user: json.user };
    } catch (error) {
      return { ok: false, message: error instanceof Error ? error.message : 'Gagal setup admin.' };
    }
  },

  async logout(): Promise<void> {
    await safe(apiRequest('/api/auth/logout', { method: 'POST' }));
  },

  async updateProfile(input: {
    nama?: string;
    jabatan?: string;
    semboyan_cabang?: string;
  }): Promise<UserAccount> {
    const json = await apiRequest<MeResponse>('/api/me', patchBody(input));
    if (!json.user) throw new Error('Gagal memperbarui profil.');
    return json.user;
  },
};
