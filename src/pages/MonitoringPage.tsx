import React, { useCallback, useEffect, useState } from 'react';
import { ShieldAlert, RefreshCw, FileBarChart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { monitoringService } from '../services/monitoringService';
import { MonitoringTarget } from '../types/logbook';

export const MonitoringPage: React.FC<{ onReviewEmployee?: (employeeId: number) => void }> = ({
  onReviewEmployee,
}) => {
  const { currentUser } = useAuth();
  const [employees, setEmployees] = useState<MonitoringTarget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setEmployees(await monitoringService.listEmployees());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data monitoring.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (!currentUser || !(currentUser.role === 'BM' || currentUser.role === 'RCEO')) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <ShieldAlert size={20} style={{ color: 'var(--g-color-base-danger)' }} />
        <span>Akses ditolak. Halaman ini untuk Branch Manager dan RCEO.</span>
      </div>
    );
  }

  const scopeLabel =
    currentUser.role === 'RCEO'
      ? 'Seluruh Cabang'
      : currentUser.branch_name || 'Cabang Anda';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Monitoring Pegawai ({scopeLabel})</h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Pantau progres pengisian logbook Staff{currentUser.role === 'RCEO' ? ' dan BM' : ''}.
          </p>
        </div>
        <button type="button" className="g-btn g-btn-outlined" onClick={() => void load()}>
          <RefreshCw size={14} /> Muat Ulang
        </button>
      </div>

      {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}

      <div className="g-card" style={{ padding: 16 }}>
        <div className="g-table-wrap">
          <table className="g-table">
            <thead>
              <tr>
                <th>Pegawai</th>
                <th>Jabatan / Cabang</th>
                <th>Role</th>
                <th>Kekuatan</th>
                <th>Dominan</th>
                <th>Target</th>
                <th>Rencana</th>
                <th>Plan</th>
                <th>Prospek</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={10} style={{ textAlign: 'center', color: 'var(--g-color-text-secondary)' }}>
                    Memuat…
                  </td>
                </tr>
              ) : employees.length === 0 ? (
                <tr>
                  <td colSpan={10} style={{ textAlign: 'center', color: 'var(--g-color-text-secondary)' }}>
                    Belum ada pegawai dalam cakupan.
                  </td>
                </tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{emp.nama}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>NIP: {emp.nip}</div>
                    </td>
                    <td>
                      <div>{emp.jabatan}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
                        {emp.area_name ? `${emp.area_name} · ` : ''}{emp.branch_name || '-'}
                      </div>
                    </td>
                    <td><span className="g-badge g-badge-brand">{emp.role}</span></td>
                    <td>{emp.counts.kekuatan}</td>
                    <td>{emp.counts.dominant}</td>
                    <td>{emp.counts.target}</td>
                    <td>{emp.counts.rencana}</td>
                    <td>{emp.counts.plan}</td>
                    <td>{emp.counts.prospek}</td>
                    <td>
                      {onReviewEmployee && (
                        <button
                          type="button"
                          className="g-btn g-btn-outlined"
                          style={{ height: 28, fontSize: 12 }}
                          onClick={() => onReviewEmployee(emp.id)}
                          title="Buka rekap & komentar untuk pegawai ini"
                        >
                          <FileBarChart size={13} /> Rekap
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
