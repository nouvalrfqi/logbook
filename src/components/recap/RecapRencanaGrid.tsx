import React from 'react';
import { CommentThread } from '../CommentThread';
import { SupervisoryComment } from '../../types/logbook';
import { RecapSection } from './RecapSection';
// MONTHS dipakai untuk header grid; disimpan di recapUtils.
import { MONTHS, type RecapData } from './recapUtils';

interface Props {
  data: RecapData;
  comments: SupervisoryComment[];
  employeeId: number;
  canComment: boolean;
  onChanged: () => void;
}

const GRID_CODE = ['P', 'R'] as const;

export const RecapRencanaGrid: React.FC<Props> = ({
  data,
  comments,
  employeeId,
  canComment,
  onChanged,
}) => {
  const rows = [...data.rencanaKerjaTahunan].sort(
    (a, b) => a.tahun - b.tahun || a.nomor_urut - b.nomor_urut || a.id - b.id
  );

  return (
    <RecapSection
      id="section-rencana"
      title="Rencana Kerja Tahunan"
      subtitle="Matriks 12 bulan × 4 minggu (P = Plan, R = Realisasi)"
      count={rows.length}
      employeeId={employeeId}
      section="RENCANA_KERJA"
      comments={comments}
      canComment={canComment}
      onChanged={onChanged}
    >
      {rows.length === 0 ? (
        <div className="g-card" style={{ padding: 16, color: 'var(--g-color-text-secondary)', fontSize: 13 }}>
          Belum ada program kerja tahunan.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {rows.map((item) => (
            <div key={item.id} className="g-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    {item.tahun} • {item.program}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
                    {item.keterangan || '-'}
                  </div>
                </div>
                <span className="g-badge g-badge-brand">{Object.keys(item.grid).length} sel terisi</span>
              </div>

              <div className="g-table-wrap">
                <table className="g-table" style={{ fontSize: 11 }}>
                  <thead>
                    <tr>
                      <th rowSpan={2}>K</th>
                      {MONTHS.map((month) => (
                        <th
                          key={month}
                          colSpan={4}
                          style={{ textAlign: 'center', borderLeft: '1px solid var(--g-color-line-generic)' }}
                        >
                          {month}
                        </th>
                      ))}
                    </tr>
                    <tr>
                      {MONTHS.flatMap((month) =>
                        [1, 2, 3, 4].map((week) => (
                          <th
                            key={`${month}-${week}`}
                            style={{
                              textAlign: 'center',
                              padding: '4px 5px',
                              borderLeft: week === 1 ? '1px solid var(--g-color-line-generic)' : undefined,
                            }}
                          >
                            {week}
                          </th>
                        ))
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {GRID_CODE.map((kode) => (
                      <tr key={kode}>
                        <td
                          style={{
                            fontWeight: 700,
                            color:
                              kode === 'P'
                                ? 'var(--g-color-text-brand)'
                                : 'var(--g-color-base-positive)',
                          }}
                        >
                          {kode}
                        </td>
                        {MONTHS.flatMap((_, monthIndex) =>
                          [1, 2, 3, 4].map((week) => {
                            const key = `${monthIndex + 1}-${week}-${kode}`;
                            const active = Boolean(item.grid[key]);
                            return (
                              <td
                                key={key}
                                style={{
                                  textAlign: 'center',
                                  padding: '6px 4px',
                                  borderLeft:
                                    week === 1
                                      ? '1px solid var(--g-color-line-generic)'
                                      : undefined,
                                  background: active
                                    ? kode === 'P'
                                      ? 'var(--g-color-base-brand)'
                                      : 'var(--g-color-base-positive)'
                                    : undefined,
                                  color: active ? '#fff' : undefined,
                                  fontWeight: active ? 700 : 400,
                                }}
                                title={`${item.program} (${MONTHS[monthIndex]} M${week} - ${kode})`}
                              >
                                {active ? '✓' : ''}
                              </td>
                            );
                          })
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <CommentThread
                employeeId={employeeId}
                section="RENCANA_KERJA"
                recordId={item.id}
                comments={comments}
                canComment={canComment}
                onCreated={onChanged}
                label="Komentar Program"
                collapsible
              />
            </div>
          ))}
        </div>
      )}
    </RecapSection>
  );
};
