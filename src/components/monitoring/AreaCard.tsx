import React from 'react';
import { MonitoringArea, MonitoringBranch, MonitoringTarget } from '../../types/logbook';
import { BranchCard } from './BranchCard';
import { ProgressBar } from './ProgressBar';
import { aggregateEmployees, employeesForBranch } from './monitoringUtils';

interface Props {
  area: MonitoringArea;
  branches: MonitoringBranch[];
  employees: MonitoringTarget[];
  onOpenBranch: (branchId: number) => void;
}

export const AreaCard: React.FC<Props> = ({ area, branches, employees, onOpenBranch }) => {
  const stats = aggregateEmployees(employees);

  return (
    <section
      className="g-card"
      style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{area.name}</h3>
          <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
            {branches.length} cabang · {employees.length} pegawai
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.1 }}>{stats.avg}%</div>
          <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>rata-rata kelengkapan</div>
        </div>
      </div>

      <ProgressBar percent={stats.avg} height={8} />

      {branches.length === 0 ? (
        <div style={{ fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
          Tidak ada cabang yang cocok dengan filter.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 10,
          }}
        >
          {branches.map((branch) => (
            <BranchCard
              key={branch.id}
              branch={branch}
              employees={employeesForBranch(employees, branch.id)}
              onOpen={() => onOpenBranch(branch.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
};
