import React from 'react';
import { MessageSquare } from 'lucide-react';
import { MonitoringTarget } from '../../types/logbook';
import { CompletenessNumber } from './CompletenessNumber';
import { completenessFromCounts, roleBadgeClass } from './monitoringUtils';

interface Props {
  employees: MonitoringTarget[];
  onOpenEmployee: (employeeId: number) => void;
}

export const BranchEmployeeTable: React.FC<Props> = ({ employees, onOpenEmployee }) => {
  const sorted = [...employees].sort((a, b) => {
    const pa = completenessFromCounts(a.counts).percent;
    const pb = completenessFromCounts(b.counts).percent;
    return pa - pb || a.nama.localeCompare(b.nama);
  });

  return (
    <div className="g-card" style={{ padding: 14 }}>
      <div className="g-table-wrap">
        <table className="g-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Role</th>
              <th>NIP</th>
              <th>Kelengkapan</th>
              <th>Belum mengisi</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: 'var(--g-color-text-secondary)' }}>
                  Belum ada pegawai di cabang ini.
                </td>
              </tr>
            ) : (
              sorted.map((employee) => {
                const info = completenessFromCounts(employee.counts);
                return (
                  <tr key={employee.id} className="monitor-row">
                    <td>
                      <div style={{ fontWeight: 600 }}>{employee.nama}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
                        {employee.jabatan || '-'}
                      </div>
                    </td>
                    <td>
                      <span className={`g-badge ${roleBadgeClass(employee.role)}`}>{employee.role}</span>
                    </td>
                    <td><code>{employee.nip}</code></td>
                    <td>
                      <CompletenessNumber percent={info.percent} size={16} />
                      <div style={{ fontSize: 10.5, color: 'var(--g-color-text-secondary)' }}>
                        {info.filled}/{info.total} section
                      </div>
                    </td>
                    <td>
                      {info.missing.length === 0 ? (
                        <span style={{ fontSize: 12, color: 'var(--g-color-base-positive)' }}>Lengkap</span>
                      ) : (
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          {info.missing.map((section) => (
                            <span key={section} className="g-badge g-badge-warning">
                              {section}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="g-btn g-btn-outlined"
                        style={{ height: 28, fontSize: 12 }}
                        onClick={() => onOpenEmployee(employee.id)}
                      >
                        <MessageSquare size={13} /> Rekap &amp; Komentar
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
  );
};
