import React from 'react';
import { ChevronRight } from 'lucide-react';
import { MonitoringBranch, MonitoringTarget } from '../../types/logbook';
import { CompletenessNumber } from './CompletenessNumber';
import { aggregateEmployees, managerNames, staffCount } from './monitoringUtils';

interface Props {
  branch: MonitoringBranch;
  employees: MonitoringTarget[];
  onOpen: () => void;
}

export const BranchCard: React.FC<Props> = ({ branch, employees, onOpen }) => {
  const stats = aggregateEmployees(employees);
  const staff = staffCount(employees);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="g-card monitor-card"
      aria-label={`Buka detail cabang ${branch.name}`}
      style={{
        padding: 14,
        textAlign: 'left',
        cursor: 'pointer',
        fontFamily: 'inherit',
        color: 'inherit',
        background: 'var(--g-color-base-background)',
        border: '1px solid var(--g-color-line-generic)',
        borderRadius: 8,
        boxShadow: 'var(--g-shadow-card)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        width: '100%',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{branch.name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
            {branch.code || branch.area_name}
          </div>
        </div>
        <ChevronRight size={16} style={{ color: 'var(--g-color-text-hint)', flexShrink: 0 }} />
      </div>

      <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
        BM: <strong style={{ color: 'var(--g-color-text-primary)' }}>{managerNames(branch)}</strong>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 8 }}>
        <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
          {staff} staff · {employees.length} pegawai
        </div>
        <div style={{ textAlign: 'right' }}>
          <CompletenessNumber percent={stats.avg} size={18} />
          <div style={{ fontSize: 10.5, color: 'var(--g-color-text-secondary)' }}>rata-rata</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {stats.attention > 0 && (
          <span className="g-badge g-badge-danger">{stats.attention} perlu perhatian</span>
        )}
        {employees.length === 0 && <span className="g-badge g-badge-normal">Belum ada staff</span>}
      </div>
    </button>
  );
};
