import React, { useCallback, useEffect, useState } from 'react';
import { ShieldAlert, UserPlus, RefreshCw, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useToast } from '../context/ToastContext';
import { orgService } from '../services/orgService';
import { userService } from '../services/userService';
import { Branch, Role, UserAccount } from '../types/logbook';
import { ROLE_LABELS } from '../utils/roles';

const ROLES: Role[] = ['STAFF', 'BM', 'RCEO', 'ADMIN'];

export const AdminUsersPage: React.FC = () => {
  const { currentUser, can } = useAuth();
  const toast = useToast();
  const { refresh } = useDatabase();

  const [users, setUsers] = useState<UserAccount[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [nip, setNip] = useState('');
  const [nama, setNama] = useState('');
  const [jabatan, setJabatan] = useState('');
  const [role, setRole] = useState<Role>('STAFF');
  const [branchId, setBranchId] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [userList, branchList] = await Promise.all([
        userService.list(),
        orgService.listBranches(),
      ]);
      setUsers(userList);
      setBranches(branchList);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat pengguna.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (!currentUser || !can('admin.users')) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <ShieldAlert size={20} style={{ color: 'var(--g-color-base-danger)' }} />
        <span>Akses ditolak. Halaman ini khusus Administrator.</span>
      </div>
    );
  }

  const needsBranch = role === 'STAFF' || role === 'BM';

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }
    if (needsBranch && !branchId) {
      setError('Cabang wajib dipilih untuk STAFF/BM.');
      return;
    }
    setSubmitting(true);
    try {
      await userService.create({
        nip: nip.trim(),
        nama: nama.trim(),
        jabatan: jabatan.trim(),
        role,
        branch_id: needsBranch ? Number(branchId) : null,
        password,
      });
      setNip('');
      setNama('');
      setJabatan('');
      setPassword('');
      setBranchId('');
      setRole('STAFF');
      await load();
      await refresh();
      toast.success('Pengguna ditambahkan.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menambahkan pengguna.';
      setError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const patchUser = async (user: UserAccount, patch: Parameters<typeof userService.update>[1]) => {
    setError(null);
    try {
      await userService.update(user.id, patch);
      await load();
      await refresh();
      toast.success('Pengguna diperbarui.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal memperbarui pengguna.';
      setError(message);
      toast.error(message);
    }
  };

  const resetPassword = (user: UserAccount) => {
    const next = window.prompt(`Password baru untuk ${user.nama} (min. 6 karakter):`);
    if (next === null) return;
    if (next.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }
    void patchUser(user, { password: next });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Manajemen Pengguna &amp; Role</h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Kelola akun, role, cabang, status aktif, dan reset password.
          </p>
        </div>
        <button type="button" className="g-btn g-btn-outlined" onClick={() => void load()}>
          <RefreshCw size={14} /> Muat Ulang
        </button>
      </div>

      {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}

      <form onSubmit={handleCreate} className="g-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Tambah Pengguna Baru</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
          <input className="g-input" placeholder="NIP" value={nip} onChange={(e) => setNip(e.target.value)} required />
          <input className="g-input" placeholder="Nama Lengkap" value={nama} onChange={(e) => setNama(e.target.value)} required />
          <input className="g-input" placeholder="Jabatan" value={jabatan} onChange={(e) => setJabatan(e.target.value)} required />
          <select className="g-select" value={role} onChange={(e) => setRole(e.target.value as Role)}>
            {ROLES.map((r) => (
              <option key={r} value={r}>{ROLE_LABELS[r]}</option>
            ))}
          </select>
          <select
            className="g-select"
            value={branchId}
            onChange={(e) => setBranchId(e.target.value)}
            disabled={!needsBranch}
          >
            <option value="">— Pilih Cabang —</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>{b.name}{b.area_name ? ` — ${b.area_name}` : ''}</option>
            ))}
          </select>
          <input
            className="g-input"
            type="password"
            autoComplete="new-password"
            placeholder="Password (min. 6 karakter)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <button type="submit" className="g-btn g-btn-primary" disabled={submitting}>
            <UserPlus size={15} /> {submitting ? 'Menyimpan…' : 'Tambah Pengguna'}
          </button>
        </div>
      </form>

      <div className="g-card" style={{ padding: 16 }}>
        <div className="g-table-wrap">
          <table className="g-table">
            <thead>
              <tr>
                <th>NIP</th>
                <th>Nama</th>
                <th>Jabatan</th>
                <th>Role</th>
                <th>Cabang</th>
                <th>Status</th>
                <th>Password</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'var(--g-color-text-secondary)' }}>Memuat…</td>
                </tr>
              ) : (
                users.map((user) => {
                  const self = user.id === currentUser.id;
                  return (
                    <tr key={user.id}>
                      <td><code>{user.nip}</code></td>
                      <td style={{ fontWeight: 600 }}>{user.nama}</td>
                      <td>{user.jabatan || '-'}</td>
                      <td>
                        <select
                          className="g-select"
                          style={{ width: 150, height: 30, padding: '2px 8px' }}
                          value={user.role}
                          disabled={self}
                          onChange={(e) => void patchUser(user, { role: e.target.value as Role })}
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <select
                          className="g-select"
                          style={{ width: 190, height: 30, padding: '2px 8px' }}
                          value={user.branch_id ?? ''}
                          onChange={(e) =>
                            void patchUser(user, {
                              branch_id: e.target.value ? Number(e.target.value) : null,
                            })
                          }
                        >
                          <option value="">—</option>
                          {branches.map((b) => (
                            <option key={b.id} value={b.id}>{b.name}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button
                          type="button"
                          disabled={self}
                          className={`g-btn ${user.active ? 'g-btn-normal' : 'g-btn-danger'}`}
                          style={{ height: 28, fontSize: 12 }}
                          onClick={() => void patchUser(user, { active: !user.active })}
                        >
                          {user.active ? 'Aktif' : 'Nonaktif'}
                        </button>
                      </td>
                      <td>
                        <button type="button" className="g-btn g-btn-outlined" style={{ height: 28, fontSize: 12 }} onClick={() => resetPassword(user)}>
                          <KeyRound size={13} /> Reset
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
