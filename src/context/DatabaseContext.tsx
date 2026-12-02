import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../services/api';
import { AppDatabase, EMPTY_DATABASE } from '../types/logbook';
import { captureMainScroll, restoreMainScroll } from '../utils/scroll';

interface DatabaseContextValue {
  db: AppDatabase;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const DatabaseContext = createContext<DatabaseContextValue | null>(null);

interface DatabaseProviderProps {
  children: React.ReactNode;
  /** False saat belum ada sesi login. */
  enabled?: boolean;
}

interface SnapshotResponse {
  status: string;
  data: AppDatabase;
}

export const DatabaseProvider: React.FC<DatabaseProviderProps> = ({ children, enabled = true }) => {
  const [db, setDb] = useState<AppDatabase>(EMPTY_DATABASE);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!enabled) {
      setDb(EMPTY_DATABASE);
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    const scrollTop = captureMainScroll();
    try {
      const json = await apiRequest<SnapshotResponse>('/api/snapshot');
      setDb(json.data);
      setError(null);
      restoreMainScroll(scrollTop);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data.');
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <DatabaseContext.Provider value={{ db, loading, error, refresh }}>
      {children}
    </DatabaseContext.Provider>
  );
};

export function useDatabase(): DatabaseContextValue {
  const ctx = useContext(DatabaseContext);
  if (!ctx) throw new Error('useDatabase must be used within DatabaseProvider');
  return ctx;
}
