import React from 'react';
import { Users } from 'lucide-react';
import { SupervisoryComment, UserAccount } from '../../types/logbook';
import { completeness, totalRecords, type RecapData } from './recapUtils';
import { CompletenessNumber } from '../monitoring/CompletenessNumber';
import { FEATURES } from '../../config/features';

interface RecapHeaderProps {
  employee: UserAccount | null;
  data: RecapData | null;
  comments: SupervisoryComment[];
}

const Metric: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div
    style={{
      padding: '8px 12px',
      borderRadius: 8,
      background: 'var(--g-color-base-generic)',
      minWidth: 96,
    }}
  >
    <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>{label}</div>
  </div>
);

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export const RecapHeader: React.FC<RecapHeaderProps> = ({ employee, data, comments }) => {
  const completenessInfo = data ? completeness(data) : null;
  const records = data ? totalRecords(data) : 0;
  const percent = completenessInfo?.percent ?? 0;
  const visibleComments = FEATURES.sectionComments
    ? comments
    : comments.filter((comment) => comment.record_id !== null);

  return (
    <div className="g-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', minWidth: 240 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: 'var(--g-color-base-selection)',
              color: 'var(--g-color-text-brand)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {employee ? initials(employee.nama) : <Users size={20} />}
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>
              {employee?.nama || 'Pegawai'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
              {employee ? `${employee.jabatan} • NIP ${employee.nip}` : '-'}
            </div>
            {employee && (
              <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                <span className="g-badge g-badge-brand">{employee.roleLabel || employee.role}</span>
                <span className="g-badge g-badge-normal">
                  {employee.area_name || '-'} / {employee.branch_name || '-'}
                </span>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Metric label="Kelengkapan" value={<CompletenessNumber percent={percent} size={18} />} />
          <Metric label="Section terisi" value={`${completenessInfo?.filled ?? 0}/7`} />
          <Metric label="Catatan" value={records} />
          <Metric label="Komentar" value={visibleComments.length} />
        </div>
      </div>
    </div>
  );
};
