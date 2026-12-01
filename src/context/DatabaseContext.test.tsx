import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DatabaseProvider, useDatabase } from './DatabaseContext';
import { EMPTY_DATABASE } from '../types/logbook';

const snapshot = {
  ...EMPTY_DATABASE,
  users: [],
  areas: [{ id: 1, name: 'Kota Banda Aceh' }],
  branches: [{ id: 1, area_id: 1, name: 'KC Banda Aceh', code: '', area_name: 'Kota Banda Aceh' }],
  capabilities: ['monitoring.read'],
};

const jsonResponse = (json: unknown, status = 200): Response =>
  ({ ok: status >= 200 && status < 300, status, json: async () => json }) as Response;

const fetchMock = vi.fn();

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <DatabaseProvider>{children}</DatabaseProvider>
);

describe('DatabaseContext (PostgreSQL snapshot)', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockResolvedValue(jsonResponse({ status: 'ok', data: snapshot }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('memuat snapshot dari /api/snapshot saat mount', async () => {
    const { result } = renderHook(() => useDatabase(), { wrapper });

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(fetchMock).toHaveBeenCalledWith('/api/snapshot', expect.anything());
    expect(result.current.db.areas).toHaveLength(1);
    expect(result.current.db.capabilities).toContain('monitoring.read');
  });

  it('refresh memuat ulang snapshot', async () => {
    const { result } = renderHook(() => useDatabase(), { wrapper });
    await waitFor(() => expect(result.current.loading).toBe(false));
    fetchMock.mockClear();

    await act(async () => {
      await result.current.refresh();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('tidak memanggil API saat provider nonaktif', async () => {
    const loginWrapper = ({ children }: { children: React.ReactNode }) => (
      <DatabaseProvider enabled={false}>{children}</DatabaseProvider>
    );
    const { result } = renderHook(() => useDatabase(), { wrapper: loginWrapper });

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.db).toEqual(EMPTY_DATABASE);
  });
});
