import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { authService } from '../services/authService';

export const ProfilePage: React.FC = () => {
  const { currentUser, setCurrentUser } = useAuth();
  const toast = useToast();

  const [nama, setNama] = useState(currentUser?.nama || '');
  const [jabatan, setJabatan] = useState(currentUser?.jabatan || '');
  const [semboyan, setSemboyan] = useState(currentUser?.semboyan_cabang || '');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!currentUser) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const updated = await authService.updateProfile({
        nama,
        jabatan,
        semboyan_cabang: semboyan,
      });
      setCurrentUser(updated);
      setSaved(true);
      toast.success('Profil diperbarui.');
      window.setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menyimpan profil.';
      setError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="g-card" style={{ maxWidth: 680, padding: 24 }}>
      <h2 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 700 }}>
        Identitas Pegawai (Cover Log Book)
      </h2>
      <p style={{ margin: '0 0 20px', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
        Data akun tersimpan di tabel <code>users</code>. Penempatan Area/Cabang diatur oleh Administrator.
      </p>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>NIP</label>
            <input className="g-input" value={currentUser.nip} disabled />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Role</label>
            <input className="g-input" value={currentUser.roleLabel} disabled />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
            Nama Lengkap
          </label>
          <input className="g-input" value={nama} onChange={(e) => setNama(e.target.value)} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
              Jabatan
            </label>
            <input className="g-input" value={jabatan} onChange={(e) => setJabatan(e.target.value)} required />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
              Area / Cabang
            </label>
            <input
              className="g-input"
              value={`${currentUser.area_name || '-'}${currentUser.branch_name ? ` / ${currentUser.branch_name}` : ''}`}
              disabled
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
            Semboyan Cabang
          </label>
          <input className="g-input" value={semboyan} onChange={(e) => setSemboyan(e.target.value)} />
        </div>

        {error && (
          <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
          <button type="submit" className="g-btn g-btn-primary" disabled={saving}>
            <Save size={15} />
            <span>{saving ? 'Menyimpan…' : 'Simpan Perubahan'}</span>
          </button>
          {saved && (
            <span className="g-badge g-badge-positive">
              <CheckCircle2 size={14} /> Tersimpan
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
