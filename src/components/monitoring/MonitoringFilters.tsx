import React from 'react';
import { RefreshCw, Search } from 'lucide-react';
import { MonitorFilters, MonitorStatus } from './monitoringUtils';

interface Props {
  filters: MonitorFilters;
  onChange: (patch: Partial<MonitorFilters>) => void;
  onReset: () => void;
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 11,
  fontWeight: 600,
  marginBottom: 4,
  color: 'var(--g-color-text-secondary)',
};

export const MonitoringFilters: React.FC<Props> = ({ filters, onChange, onReset }) => (
  <div
    className="g-card"
    style={{
      padding: 12,
      display: 'flex',
      gap: 10,
      alignItems: 'flex-end',
      flexWrap: 'wrap',
    }}
  >
    <div style={{ flex: '2 1 240px' }}>
      <label style={labelStyle}>Cari</label>
      <div style={{ position: 'relative' }}>
        <Search
          size={14}
          style={{
            position: 'absolute',
            left: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--g-color-text-hint)',
          }}
        />
        <input
          className="g-input"
          aria-label="Cari pegawai"
          style={{ paddingLeft: 30 }}
          placeholder="Cari nama / NIP..."
          value={filters.query}
          onChange={(event) => onChange({ query: event.target.value })}
        />
      </div>
    </div>
    <div style={{ flex: '1 1 180px' }}>
      <label style={labelStyle}>Status</label>
      <select
        className="g-select"
        aria-label="Filter status"
        value={filters.status}
        onChange={(event) => onChange({ status: event.target.value as MonitorStatus })}
      >
        <option value="all">Semua Status</option>
        <option value="attention">Perlu perhatian (&lt;50%)</option>
        <option value="complete">Lengkap (&ge;80%)</option>
      </select>
    </div>
    <button
      type="button"
      className="g-btn g-btn-outlined"
      style={{ height: 34, fontSize: 12 }}
      onClick={onReset}
    >
      <RefreshCw size={13} /> Reset
    </button>
  </div>
);
