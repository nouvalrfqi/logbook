import React from 'react';
import { CommentThread } from '../CommentThread';
import { SupervisoryComment } from '../../types/logbook';
import { RecapSection } from './RecapSection';
import type { RecapData } from './recapUtils';

interface Props {
  data: RecapData;
  comments: SupervisoryComment[];
  employeeId: number;
  canComment: boolean;
  onChanged: () => void;
}

export const RecapPlanRiil: React.FC<Props> = ({ data, comments, employeeId, canComment, onChanged }) => {
  const rows = [...data.planRealisasiLogs].sort(
    (a, b) => b.tanggal_periode.localeCompare(a.tanggal_periode) || b.id - a.id
  );

  return (
    <RecapSection
      id="section-plan"
      title="Plan & Riil"
      subtitle="Harian / mingguan / bulanan + konseling"
      count={rows.length}
      employeeId={employeeId}
      section="PLAN_RIIL"
      comments={comments}
      canComment={canComment}
      onChanged={onChanged}
    >
      {rows.length === 0 ? (
        <div className="g-card" style={{ padding: 16, color: 'var(--g-color-text-secondary)', fontSize: 13 }}>
          Belum ada catatan Plan &amp; Riil.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {rows.map((item) => (
            <div key={item.id} className="g-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="g-badge g-badge-brand">{item.tipe_periode}</span>
                <span className="g-badge g-badge-normal">{item.tanggal_periode}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ padding: 10, borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--g-color-text-secondary)' }}>Plan (Rencana)</div>
                  <div style={{ fontSize: 13, marginTop: 4 }}>{item.plan_rencana || '-'}</div>
                </div>
                <div style={{ padding: 10, borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--g-color-text-secondary)' }}>Riil (Realisasi)</div>
                  <div style={{ fontSize: 13, marginTop: 4 }}>{item.riil_realisasi || '-'}</div>
                </div>
              </div>
              {(item.konseling || item.komitmen) && (
                <div style={{ fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>
                  {item.konseling && <div><strong>Konseling:</strong> {item.konseling}</div>}
                  {item.komitmen && <div><strong>Komitmen:</strong> {item.komitmen}</div>}
                </div>
              )}
              <CommentThread
                employeeId={employeeId}
                section="PLAN_RIIL"
                recordId={item.id}
                comments={comments}
                canComment={canComment}
                onCreated={onChanged}
                label="Komentar"
                collapsible
              />
            </div>
          ))}
        </div>
      )}
    </RecapSection>
  );
};
