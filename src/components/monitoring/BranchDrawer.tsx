import React, { useEffect } from 'react';
import { X, MessageSquare } from 'lucide-react';
import { MonitoringBranch, MonitoringTarget } from '../../types/logbook';
import { ProgressBar } from './ProgressBar';
import {
  aggregateEmployees,
  completenessFromCounts,
  initials,
  managerNames,
  roleBadgeClass,
  staffCount,
} from './monitoringUtils';

interface Props {
  branch: MonitoringBranch;
  employees: MonitoringTarget[];
  onClose: () => void;
  onOpenEmployee: (employeeId: number) => void;
}

export const BranchDrawer: React.FC<Props> = ({ branch, employees, onClose, onOpenEmployee }) => {
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const stats = aggregateEmployees(employees);
  const staff = staffCount(employees);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(0,0,0,0.45)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Detail cabang ${branch.name}`}
        onClick={(event) => event.stopPropagation()}
        style={{
          width: 'min(540px, 100vw)',
          height: '100%',
          background: 'var(--g-color-base-background)',
          boxShadow: 'var(--g-shadow-float)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <header
          style={{
            padding: 16,
            borderBottom: '1px solid var(--g-color-line-generic)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)', fontWeight: 600 }}>
              DETAIL CABANG
            </div>
            <h3 style={{ margin: '2px 0 0', fontSize: 18, fontWeight: 700 }}>{branch.name}</h3>
            <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
              {branch.area_name}
              {branch.code ? ` · ${branch.code}` : ''}
            </div>
            <div style={{ fontSize: 12, marginTop: 4 }}>
              BM: <strong>{managerNames(branch)}</strong>
            </div>
          </div>
          <button
            type="button"
            className="g-btn g-btn-normal"
            style={{ width: 32, height: 32, padding: 0, flexShrink: 0 }}
            onClick={onClose}
            aria-label="Tutup detail cabang"
          >
            <X size={16} />
          </button>
        </header>

        <div style={{ padding: 16, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 8,
            }}
          >
            <div style={{ padding: 10, borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{staff}</div>
              <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>Staff</div>
            </div>
            <div style={{ padding: 10, borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{employees.length}</div>
              <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>Pegawai</div>
            </div>
            <div style={{ padding: 10, borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{stats.avg}%</div>
              <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>Rata-rata</div>
            </div>
          </div>

          {stats.attention > 0 && (
            <div style={{ fontSize: 12, color: 'var(--g-color-base-danger)' }}>
              {stats.attention} pegawai dengan kelengkapan di bawah 50%.
            </div>
          )}

          {employees.length === 0 ? (
            <div className="g-card" style={{ padding: 16, fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
              Belum ada pegawai yang cocok dengan filter di cabang ini.
            </div>
          ) : (
            employees.map((employee) => {
              const info = completenessFromCounts(employee.counts);
              return (
                <div
                  key={employee.id}
                  className="g-card"
                  style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}
                >
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: 'var(--g-color-base-selection)',
                        color: 'var(--g-color-text-brand)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {initials(employee.nama)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: 13.5 }}>{employee.nama}</strong>
                        <span className={`g-badge ${roleBadgeClass(employee.role)}`}>{employee.role}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
                        {employee.jabatan || '-'} • NIP {employee.nip}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>{info.percent}%</div>
                      <div style={{ fontSize: 10.5, color: 'var(--g-color-text-secondary)' }}>
                        {info.filled}/{info.total} section
                      </div>
                    </div>
                  </div>

                  <ProgressBar percent={info.percent} />

                  {info.missing.length > 0 && (
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {info.missing.map((section) => (
                        <span key={section} className="g-badge g-badge-warning">
                          Belum: {section}
                        </span>
                      ))}
                    </div>
                  )}

                  <div>
                    <button
                      type="button"
                      className="g-btn g-btn-outlined"
                      style={{ height: 28, fontSize: 12 }}
                      onClick={() => onOpenEmployee(employee.id)}
                    >
                      <MessageSquare size={13} /> Rekap &amp; Komentar
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
