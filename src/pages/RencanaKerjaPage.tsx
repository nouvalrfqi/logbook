import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { logbookService } from '../services/logbookService';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const RencanaKerjaPage: React.FC = () => {
  const { currentUser, can } = useAuth();
  const { db, refresh } = useDatabase();
  const [tahun, setTahun] = useState(2026);
  const [program, setProgram] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!currentUser) return null;
  const canWrite = can('logbook.write');
  const rows = db.rencanaKerjaTahunan.filter(
    (r) => r.employee_id === currentUser.id && r.tahun === tahun
  );

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await logbookService.createRencanaKerja({ tahun, program, keterangan });
      setProgram('');
      setKeterangan('');
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan.');
    } finally {
      setBusy(false);
    }
  };

  const toggleCell = async (rowId: number, key: string, checked: boolean) => {
    const [bulan, minggu, kode] = key.split('-');
    try {
      await logbookService.setRencanaGrid(rowId, {
        bulan: Number(bulan),
        minggu: Number(minggu),
        kode,
        checked,
      });
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memperbarui sel.');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await logbookService.deleteRencanaKerja(id);
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Rencana Kerja Tahun {tahun}</h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Halaman 20–22 PDF — Klik sel minggu (1–4) untuk menandai <strong>P</strong> (Plan) &amp; <strong>R</strong> (Realisasi).
          </p>
        </div>
        <select className="g-select" style={{ width: 120 }} value={tahun} onChange={(e) => setTahun(Number(e.target.value))}>
          <option value={2026}>2026</option>
          <option value={2027}>2027</option>
        </select>
      </div>

      {canWrite && (
        <form onSubmit={handleAdd} className="g-card" style={{ padding: 16, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <input className="g-input" style={{ flex: '2 1 240px' }} placeholder="Nama Program Kerja..." value={program} onChange={(e) => setProgram(e.target.value)} required />
          <input className="g-input" style={{ flex: '1 1 180px' }} placeholder="Keterangan..." value={keterangan} onChange={(e) => setKeterangan(e.target.value)} />
          <button type="submit" className="g-btn g-btn-primary" disabled={busy}>
            <Plus size={15} /> {busy ? 'Menyimpan…' : 'Tambah Program'}
          </button>
        </form>
      )}
      {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}

      <div className="g-card" style={{ padding: 14 }}>
        <div className="g-table-wrap">
          <table className="g-table" style={{ fontSize: 11.5 }}>
            <thead>
              <tr>
                <th rowSpan={2}>No</th>
                <th rowSpan={2} style={{ minWidth: 180 }}>Program</th>
                <th rowSpan={2}>K</th>
                {MONTHS.map((m) => (
                  <th key={m} colSpan={4} style={{ textAlign: 'center', borderLeft: '1px solid var(--g-color-line-generic)' }}>
                    {m}
                  </th>
                ))}
                {canWrite && <th rowSpan={2}>Aksi</th>}
              </tr>
              <tr>
                {MONTHS.map((m) =>
                  [1, 2, 3, 4].map((w) => (
                    <th key={`${m}-${w}`} style={{ textAlign: 'center', padding: '4px 5px', borderLeft: w === 1 ? '1px solid var(--g-color-line-generic)' : undefined }}>
                      {w}
                    </th>
                  ))
                )}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={canWrite ? 52 : 51} style={{ textAlign: 'center', color: 'var(--g-color-text-secondary)' }}>
                    Belum ada program kerja untuk tahun {tahun}.
                  </td>
                </tr>
              ) : (
                rows.map((r, idx) => (
                  <React.Fragment key={r.id}>
                    {(['P', 'R'] as const).map((kode) => (
                      <tr key={`${r.id}-${kode}`}>
                        {kode === 'P' && (
                          <>
                            <td rowSpan={2}>{idx + 1}</td>
                            <td rowSpan={2}>
                              <div style={{ fontWeight: 600 }}>{r.program}</div>
                              {r.keterangan && (
                                <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>{r.keterangan}</div>
                              )}
                            </td>
                          </>
                        )}
                        <td style={{ fontWeight: 700, color: kode === 'P' ? 'var(--g-color-text-brand)' : 'var(--g-color-base-positive)' }}>
                          {kode}
                        </td>
                        {MONTHS.map((_, mIdx) =>
                          [1, 2, 3, 4].map((w) => {
                            const key = `${mIdx + 1}-${w}-${kode}`;
                            const active = Boolean(r.grid[key]);
                            return (
                              <td
                                key={key}
                                onClick={() => {
                                  if (canWrite) void toggleCell(r.id, key, !active);
                                }}
                                style={{
                                  cursor: canWrite ? 'pointer' : 'default',
                                  textAlign: 'center',
                                  padding: '6px 4px',
                                  borderLeft: w === 1 ? '1px solid var(--g-color-line-generic)' : undefined,
                                  background: active ? (kode === 'P' ? 'var(--g-color-base-brand)' : 'var(--g-color-base-positive)') : undefined,
                                  color: active ? '#fff' : undefined,
                                  fontWeight: active ? 700 : 400,
                                }}
                                title={`${r.program} (${MONTHS[mIdx]} M${w} - ${kode})`}
                              >
                                {active ? '✓' : ''}
                              </td>
                            );
                          })
                        )}
                        {kode === 'P' && canWrite && (
                          <td rowSpan={2}>
                            <button type="button" className="g-btn g-btn-danger" style={{ height: 26, padding: '0 8px' }} onClick={() => void handleDelete(r.id)}>
                              <Trash2 size={13} />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
