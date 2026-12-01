import React, { createContext, useContext, useEffect, useState } from 'react';
import { BrandAccent, GravityTheme } from '../types/logbook';

interface ThemeContextValue {
  theme: GravityTheme;
  accent: BrandAccent;
  setTheme: (theme: GravityTheme) => void;
  setAccent: (accent: BrandAccent) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_KEY = 'bsi_logbook_gravity_theme';
const ACCENT_KEY = 'bsi_logbook_gravity_accent';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<GravityTheme>(() => {
    const saved = localStorage.getItem(THEME_KEY) as GravityTheme | null;
    return saved || 'light';
  });

  const [accent, setAccentState] = useState<BrandAccent>(() => {
    const saved = localStorage.getItem(ACCENT_KEY) as BrandAccent | null;
    return saved || 'bsi';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    localStorage.setItem(ACCENT_KEY, accent);
  }, [accent]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        accent,
        setTheme: setThemeState,
        setAccent: setAccentState,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
