import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { Role, UserAccount } from '../types/logbook';
import { roleCapabilities } from '../utils/roles';

interface AuthContextValue {
  currentUser: UserAccount | null;
  isLoading: boolean;
  needsSetup: boolean;
  login: (nip: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
  setupAdmin: (
    nip: string,
    password: string,
    setupToken: string
  ) => Promise<{ ok: boolean; message?: string }>;
  hasRole: (...roles: Role[]) => boolean;
  can: (capability: string) => boolean;
  setCurrentUser: (user: UserAccount | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);

  useEffect(() => {
    let active = true;

    const loadSession = async () => {
      const [sessionResult, statusResult] = await Promise.all([
        authService.me(),
        authService.status(),
      ]);
      if (!active) return;
      if (sessionResult.ok && sessionResult.user) setCurrentUser(sessionResult.user);
      setNeedsSetup(statusResult.needsSetup);
      setIsLoading(false);
    };

    void loadSession();
    return () => {
      active = false;
    };
  }, []);

  const login = async (nip: string, password: string) => {
    const result = await authService.login(nip, password);
    if (result.ok && result.user) {
      setCurrentUser(result.user);
      return { ok: true };
    }
    setCurrentUser(null);
    return { ok: false, message: result.message || 'NIP atau password tidak valid.' };
  };

  const logout = async () => {
    await authService.logout();
    setCurrentUser(null);
  };

  const setupAdmin = async (nip: string, password: string, setupToken: string) => {
    const result = await authService.setup(nip, password, setupToken);
    if (result.ok && result.user) {
      setCurrentUser(result.user);
      setNeedsSetup(false);
      return { ok: true };
    }
    return { ok: false, message: result.message || 'Setup awal gagal.' };
  };

  const hasRole = useCallback(
    (...roles: Role[]) => {
      if (!currentUser) return false;
      return roles.includes(currentUser.role);
    },
    [currentUser]
  );

  const can = useCallback(
    (capability: string) => roleCapabilities(currentUser?.role).includes(capability),
    [currentUser]
  );

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isLoading,
        needsSetup,
        login,
        logout,
        setupAdmin,
        hasRole,
        can,
        setCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
