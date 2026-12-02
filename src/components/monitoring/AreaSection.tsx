import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { MonitoringArea, MonitoringTarget } from '../../types/logbook';
import { BranchCard } from './BranchCard';
import { CompletenessNumber } from './CompletenessNumber';
import { aggregateEmployees, employeesForBranch } from './monitoringUtils';

interface Props {
  area: MonitoringArea;
  employees: MonitoringTarget[];
  onOpenBranch: (branchId: number) => void;
  forceOpen?: boolean;
  defaultOpen?: boolean;
}

export const AreaSection: React.FC<Props> = ({
  area,
  employees,
  onOpenBranch,
  forceOpen = false,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen || forceOpen);
  const stats = aggregateEmployees(employees);

  useEffect(() => {
    if (forceOpen) setOpen(true);
  }, [forceOpen]);

  return (
    <section className="g-card" style={{ padding: 0, overflow: 'hidden' }}>
      <button
        type="button"
        className="area-header"
        aria-expanded={open}
        aria-controls={`area-${area.id}-content`}
        onClick={() => setOpen((value) => !value)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          width: '100%',
          padding: '12px 14px',
          border: 'none',
          borderRadius: 0,
          background: 'transparent',
          boxShadow: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
          color: 'inherit',
          textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          {open ? (
            <ChevronDown size={16} style={{ flexShrink: 0 }} />
          ) : (
            <ChevronRight size={16} style={{ flexShrink: 0 }} />
          )}
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Area : {area.name}</div>
            <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
              {area.branches.length} cabang · {employees.length} pegawai
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <div style={{ textAlign: 'right' }}>
            <CompletenessNumber percent={stats.avg} size={18} />
            <div style={{ fontSize: 10.5, color: 'var(--g-color-text-secondary)' }}>rata-rata</div>
          </div>
          {stats.attention > 0 && (
            <span className="g-badge g-badge-danger">{stats.attention} perhatian</span>
          )}
        </div>
      </button>

      {open && (
        <div
          id={`area-${area.id}-content`}
          className="accordion-body"
          style={{
            borderTop: '1px solid var(--g-color-line-generic)',
            padding: 12,
            background: 'var(--g-color-base-generic)',
          }}
        >
          {area.branches.length === 0 ? (
            <div className="g-card" style={{ padding: 14, fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>
              Belum ada cabang di area ini.
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 10,
              }}
            >
              {area.branches.map((branch) => (
                <BranchCard
                  key={branch.id}
                  branch={branch}
                  employees={employeesForBranch(employees, branch.id)}
                  onOpen={() => onOpenBranch(branch.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
