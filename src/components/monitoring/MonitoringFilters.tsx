import React from 'react';
import { RefreshCw, Search } from 'lucide-react';
import { MonitoringArea } from '../../types/logbook';
import { MonitorFilters, MonitorRoleFilter, MonitorStatus } from './monitoringUtils';

interface Props {
  areas: MonitoringArea[];
  filters: MonitorFilters;
  isBm: boolean;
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

export const MonitoringFilters: React.FC<Props> = ({ areas, filters, isBm, onChange, onReset }) => {
  const branchOptions = filters.areaId
    ? areas.find((area) => area.id === filters.areaId)?.branches ?? []
    : areas.flatMap((area) => area.branches);

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 15,
        paddingBottom: 4,
        background: 'var(--g-color-base-canvas)',
      }}
    >
      <div className="g-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 10,
          }}
        >
          {!isBm && (
            <>
              <div>
                <label style={labelStyle}>Area</label>
                <select
                  className="g-select"
                  aria-label="Filter area"
                  value={filters.areaId ?? ''}
                  onChange={(event) =>
                    onChange({
                      areaId: event.target.value ? Number(event.target.value) : null,
                      branchFilterId: null,
                    })
                  }
                >
                  <option value="">Semua Area</option>
                  {areas.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Cabang</label>
                <select
                  className="g-select"
                  aria-label="Filter cabang"
                  value={filters.branchFilterId ?? ''}
                  onChange={(event) =>
                    onChange({
                      branchFilterId: event.target.value ? Number(event.target.value) : null,
                    })
                  }
                >
                  <option value="">Semua Cabang</option>
                  {branchOptions.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Role</label>
                <select
                  className="g-select"
                  aria-label="Filter role"
                  value={filters.role}
                  onChange={(event) => onChange({ role: event.target.value as MonitorRoleFilter })}
                >
                  <option value="ALL">Semua Role</option>
                  <option value="STAFF">Staff</option>
                  <option value="BM">BM</option>
                </select>
              </div>
            </>
          )}
          <div>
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
          <div>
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
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
            {isBm ? 'Cakupan: cabang Anda' : 'Filter berdasarkan area, cabang, role, dan kelengkapan.'}
          </span>
          <button type="button" className="g-btn g-btn-outlined" style={{ height: 30, fontSize: 12 }} onClick={onReset}>
            <RefreshCw size={13} /> Reset Filter
          </button>
        </div>
      </div>
    </div>
  );
};
