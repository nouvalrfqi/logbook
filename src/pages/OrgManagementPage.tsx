import React, { useCallback, useEffect, useState } from 'react';
import { ShieldAlert, Plus, Trash2, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useToast } from '../context/ToastContext';
import { orgService } from '../services/orgService';
import { Area, Branch } from '../types/logbook';

export const OrgManagementPage: React.FC = () => {
  const { can } = useAuth();
  const toast = useToast();
  const { refresh } = useDatabase();

  const [areas, setAreas] = useState<Area[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [areaName, setAreaName] = useState('');
  const [branchName, setBranchName] = useState('');
  const [branchArea, setBranchArea] = useState('');
  const [branchCode, setBranchCode] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [areaList, branchList] = await Promise.all([
        orgService.listAreas(),
        orgService.listBranches(),
      ]);
      setAreas(areaList);
      setBranches(branchList);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat organisasi.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (!can('admin.org')) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <ShieldAlert size={20} style={{ color: 'var(--g-color-base-danger)' }} />
        <span>Akses ditolak. Halaman ini khusus Administrator.</span>
      </div>
    );
  }

  const createArea = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await orgService.createArea(areaName);
      setAreaName('');
      await load();
      await refresh();
      toast.success('Area ditambahkan.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal membuat area.';
      setError(message);
      toast.error(message);
    }
  };

  const removeArea = async (id: number) => {
    if (!window.confirm('Hapus area ini?')) return;
    setError(null);
    try {
      await orgService.deleteArea(id);
      await load();
      await refresh();
      toast.success('Area dihapus.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus area.';
      setError(message);
      toast.error(message);
    }
  };

  const createBranch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!branchArea) {
      setError('Pilih area terlebih dahulu.');
      return;
    }
    try {
      await orgService.createBranch({
        area_id: Number(branchArea),
        name: branchName,
        code: branchCode,
      });
      setBranchName('');
      setBranchCode('');
      await load();
      await refresh();
      toast.success('Cabang ditambahkan.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal membuat cabang.';
      setError(message);
      toast.error(message);
    }
  };

  const removeBranch = async (id: number) => {
    if (!window.confirm('Hapus cabang ini?')) return;
    setError(null);
    try {
      await orgService.deleteBranch(id);
      await load();
      await refresh();
      toast.success('Cabang dihapus.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus cabang.';
      setError(message);
      toast.error(message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Manajemen Area &amp; Cabang</h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Area = kabupaten/kota; satu area membawahi beberapa cabang (KC/KCP).
          </p>
        </div>
        <button type="button" className="g-btn g-btn-outlined" onClick={() => void load()}>
          <RefreshCw size={14} /> Muat Ulang
        </button>
      </div>

      {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <div className="g-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Area (Kabupaten/Kota)</div>
          <form onSubmit={createArea} style={{ display: 'flex', gap: 8 }}>
            <input className="g-input" placeholder="Nama area" value={areaName} onChange={(e) => setAreaName(e.target.value)} required />
            <button type="submit" className="g-btn g-btn-primary"><Plus size={14} /> Tambah</button>
          </form>
          {loading ? (
            <div style={{ fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>Memuat…</div>
          ) : (
            areas.map((area) => (
              <div key={area.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
                <span style={{ fontSize: 13 }}>{area.name}</span>
                <button type="button" className="g-btn g-btn-danger" style={{ height: 26, padding: '0 8px' }} onClick={() => void removeArea(area.id)}>
                  <Trash2 size={12} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="g-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Cabang (KC/KCP)</div>
          <form onSubmit={createBranch} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <select className="g-select" value={branchArea} onChange={(e) => setBranchArea(e.target.value)} required style={{ flex: '1 1 150px' }}>
              <option value="">— Pilih Area —</option>
              {areas.map((area) => (
                <option key={area.id} value={area.id}>{area.name}</option>
              ))}
            </select>
            <input className="g-input" placeholder="Nama cabang" value={branchName} onChange={(e) => setBranchName(e.target.value)} required style={{ flex: '1 1 150px' }} />
            <input className="g-input" placeholder="Kode (opsional)" value={branchCode} onChange={(e) => setBranchCode(e.target.value)} style={{ flex: '1 1 100px' }} />
            <button type="submit" className="g-btn g-btn-primary"><Plus size={14} /> Tambah</button>
          </form>
          {loading ? (
            <div style={{ fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>Memuat…</div>
          ) : (
            branches.map((branch) => (
              <div key={branch.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{branch.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>
                    {branch.area_name}{branch.code ? ` • ${branch.code}` : ''}
                  </div>
                </div>
                <button type="button" className="g-btn g-btn-danger" style={{ height: 26, padding: '0 8px' }} onClick={() => void removeBranch(branch.id)}>
                  <Trash2 size={12} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
