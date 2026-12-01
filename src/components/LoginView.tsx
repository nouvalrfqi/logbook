import React, { useState } from 'react';
import { BookOpen, Lock, Sun, Moon, Contrast, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { GravityTheme } from '../types/logbook';

const THEME_OPTIONS: { id: GravityTheme; label: string; icon: React.ReactNode }[] = [
  { id: 'light', label: 'Light', icon: <Sun size={14} /> },
  { id: 'dark', label: 'Dark', icon: <Moon size={14} /> },
  { id: 'light-hc', label: 'Light HC', icon: <Contrast size={14} /> },
  { id: 'dark-hc', label: 'Dark HC', icon: <Contrast size={14} /> },
];

export const LoginView: React.FC = () => {
  const { login, setupAdmin, isLoading, needsSetup } = useAuth();
  const { theme, setTheme, accent, setAccent } = useTheme();

  const [nip, setNip] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [setupNip, setSetupNip] = useState('');
  const [setupPassword, setSetupPassword] = useState('');
  const [setupToken, setSetupToken] = useState('');
  const [setupError, setSetupError] = useState('');
  const [setupSubmitting, setSetupSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await login(nip, password);
      if (!res.ok) {
        setError(res.message || 'Gagal login');
      } else {
        setError('');
      }
    } catch {
      setError('Gagal memproses login. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (setupSubmitting) return;
    setSetupSubmitting(true);
    try {
      const res = await setupAdmin(setupNip, setupPassword, setupToken);
      if (!res.ok) {
        setSetupError(res.message || 'Gagal setup admin');
      } else {
        setSetupError('');
      }
    } catch {
      setSetupError('Gagal memproses setup admin. Silakan coba lagi.');
    } finally {
      setSetupSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px',
        background: 'var(--g-color-base-canvas)',
      }}
    >
      {/* Top Gravity Theme Switcher */}
      <div
        style={{
          position: 'fixed',
          top: 16,
          right: 16,
          display: 'flex',
          gap: 6,
          padding: 6,
          borderRadius: 10,
          background: 'var(--g-color-base-background)',
          border: '1px solid var(--g-color-line-generic)',
          boxShadow: 'var(--g-shadow-card)',
        }}
      >
        {THEME_OPTIONS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id)}
            className={`g-btn ${theme === t.id ? 'g-btn-primary' : 'g-btn-normal'}`}
            style={{ height: 28, padding: '0 10px', fontSize: 12 }}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setAccent(accent === 'bsi' ? 'gravity' : 'bsi')}
          className="g-btn g-btn-outlined"
          style={{ height: 28, padding: '0 10px', fontSize: 12 }}
          title="Ganti warna aksen Gravity / BSI"
        >
          {accent === 'bsi' ? 'BSI Emerald' : 'Gravity Blue'}
        </button>
      </div>

      <div
        className="g-card"
        style={{
          width: '100%',
          maxWidth: 460,
          padding: 32,
          boxShadow: 'var(--g-shadow-float)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 12,
              background: 'var(--g-color-base-brand)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <BookOpen size={24} />
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}>
              BSI Region 1 — Log Book
            </div>
            <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
              PWA Employee Log Book • Staff / BM / RCEO / Admin
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label
              style={{
                display: 'block',
                fontSize: 12,
                fontWeight: 600,
                marginBottom: 6,
                color: 'var(--g-color-text-complementary)',
              }}
            >
              NIP Pegawai
            </label>
            <input
              className="g-input"
              value={nip}
              onChange={(e) => setNip(e.target.value)}
              placeholder="Masukkan NIP (contoh: 20260101)"
              required
            />
          </div>

          <div>
            <label
              style={{
                display: 'block',
                fontSize: 12,
                fontWeight: 600,
                marginBottom: 6,
                color: 'var(--g-color-text-complementary)',
              }}
            >
              Password
            </label>
            <input
              type="password"
              className="g-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
            />
          </div>

          {error && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 12px',
                borderRadius: 8,
                background: 'var(--g-color-base-danger-light)',
                color: 'var(--g-color-base-danger)',
                fontSize: 12,
              }}
            >
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="g-btn g-btn-primary"
            style={{ height: 40, marginTop: 4 }}
            disabled={submitting || isLoading}
          >
            <Lock size={15} />
            <span>{submitting ? 'Memeriksa…' : 'Masuk ke Aplikasi'}</span>
          </button>
        </form>

        {needsSetup && (
          <form
            onSubmit={handleSetup}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              marginTop: 24,
              paddingTop: 20,
              borderTop: '1px solid var(--g-color-line-generic)',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700 }}>Setup Admin Awal</div>
            <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
              Setup sekali pakai. Gunakan NIP admin dari server dan buat password minimal 8 karakter.
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: 12,
                  fontWeight: 600,
                  marginBottom: 6,
                  color: 'var(--g-color-text-complementary)',
                }}
              >
                NIP Admin
              </label>
              <input
                className="g-input"
                value={setupNip}
                onChange={(e) => setSetupNip(e.target.value)}
                placeholder="NIP Admin"
                required
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: 12,
                  fontWeight: 600,
                  marginBottom: 6,
                  color: 'var(--g-color-text-complementary)',
                }}
              >
                Password Setup Admin
              </label>
              <input
                type="password"
                className="g-input"
                value={setupPassword}
                onChange={(e) => setSetupPassword(e.target.value)}
                placeholder="Password setup admin"
                required
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: 12,
                  fontWeight: 600,
                  marginBottom: 6,
                  color: 'var(--g-color-text-complementary)',
                }}
              >
                Token Setup dari Server
              </label>
              <input
                type="password"
                className="g-input"
                value={setupToken}
                onChange={(e) => setSetupToken(e.target.value)}
                placeholder="Token setup dari server"
                required
              />
            </div>
            {setupError && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: 'var(--g-color-base-danger-light)',
                  color: 'var(--g-color-base-danger)',
                  fontSize: 12,
                }}
              >
                <AlertCircle size={15} />
                <span>{setupError}</span>
              </div>
            )}
            <button
              type="submit"
              className="g-btn g-btn-primary"
              style={{ height: 40 }}
              disabled={setupSubmitting || isLoading}
            >
              <Lock size={15} />
              <span>{setupSubmitting ? 'Menyimpan…' : 'Buat Admin & Masuk'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
