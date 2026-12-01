import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { CommentThread } from '../CommentThread';
import { SupervisoryComment } from '../../types/logbook';
import { RecapSection } from './RecapSection';
import { commentsFor, type RecapData } from './recapUtils';

interface Props {
  data: RecapData;
  comments: SupervisoryComment[];
  employeeId: number;
  canComment: boolean;
  onChanged: () => void;
}

export const RecapDominant: React.FC<Props> = ({ data, comments, employeeId, canComment, onChanged }) => {
  const [openId, setOpenId] = useState<number | null>(null);
  const rows = [...data.dominantActivities].sort(
    (a, b) => a.periode_start.localeCompare(b.periode_start) || a.id - b.id
  );

  return (
    <RecapSection
      id="section-dominant"
      title="Dominan Activity"
      subtitle="Aktivitas & realisasi per 3 bulan"
      count={rows.length}
      employeeId={employeeId}
      section="DOMINANT_ACTIVITY"
      comments={comments}
      canComment={canComment}
      onChanged={onChanged}
    >
      {rows.length === 0 ? (
        <div className="g-card" style={{ padding: 16, color: 'var(--g-color-text-secondary)', fontSize: 13 }}>
          Belum ada catatan Dominan Activity.
        </div>
      ) : (
        <div className="g-card" style={{ padding: 14 }}>
          <div className="g-table-wrap">
            <table className="g-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Dominan Activity</th>
                  <th>Periode</th>
                  <th>Realisasi Per 3 Bulan</th>
                  <th>Komentar</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item, index) => {
                  const recordComments = commentsFor(comments, 'DOMINANT_ACTIVITY', item.id);
                  return (
                    <React.Fragment key={item.id}>
                      <tr>
                        <td>{index + 1}</td>
                        <td>{item.aktivitas}</td>
                        <td style={{ whiteSpace: 'nowrap' }}>
                          {item.periode_start} s/d {item.periode_finish}
                        </td>
                        <td>{item.realisasi || '-'}</td>
                        <td>
                          <button
                            type="button"
                            className="g-btn g-btn-outlined"
                            style={{ height: 26, padding: '0 8px', fontSize: 11 }}
                            aria-label={`Komentar (${recordComments.length})`}
                            title="Buka/tutup komentar"
                            onClick={() => setOpenId(openId === item.id ? null : item.id)}
                          >
                            <MessageSquare size={12} /> {recordComments.length}
                          </button>
                        </td>
                      </tr>
                      {openId === item.id && (
                        <tr>
                          <td colSpan={5} style={{ background: 'var(--g-color-base-generic)' }}>
                            <CommentThread
                              employeeId={employeeId}
                              section="DOMINANT_ACTIVITY"
                              recordId={item.id}
                              comments={comments}
                              canComment={canComment}
                              onCreated={onChanged}
                              label="Komentar"
                            />
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </RecapSection>
  );
};
