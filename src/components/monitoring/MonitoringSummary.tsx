import React from 'react';
import { Building2, Network, Users, AlertTriangle, Gauge } from 'lucide-react';
import { MonitoringArea, MonitoringTarget } from '../../types/logbook';
import { ProgressBar } from './ProgressBar';
import { aggregateEmployees } from './monitoringUtils';

interface Props {
  employees: MonitoringTarget[];
  areas: MonitoringArea[];
  branchCount: number;
}

const Metric: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  danger?: boolean;
}> = ({ icon, label, value, danger }) => (
  <div className="g-card" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: 8,
        background: danger ? 'var(--g-color-base-danger-light)' : 'var(--g-color-base-selection)',
        color: danger ? 'var(--g-color-base-danger)' : 'var(--g-color-text-brand)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>{label}</div>
    </div>
  </div>
);

export const MonitoringSummary: React.FC<Props> = ({ employees, areas, branchCount }) => {
  const stats = aggregateEmployees(employees);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 10,
        }}
      >
        <Metric icon={<Users size={16} />} label="Pegawai (terfilter)" value={stats.total} />
        <Metric icon={<Building2 size={16} />} label="Cabang" value={branchCount} />
        <Metric icon={<Network size={16} />} label="Area" value={areas.length} />
        <Metric
          icon={<AlertTriangle size={16} />}
          label="Perlu perhatian (<50%)"
          value={stats.attention}
          danger={stats.attention > 0}
        />
        <Metric icon={<Gauge size={16} />} label="Rata-rata kelengkapan" value={`${stats.avg}%`} />
      </div>
      <ProgressBar percent={stats.avg} height={8} />
    </div>
  );
};
