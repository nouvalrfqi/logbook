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

export const RecapMyHope: React.FC<Props> = ({ data, comments, employeeId, canComment, onChanged }) => (
  <RecapSection
    id="section-my-hope"
    title="My Hope (An Inspiration)"
    subtitle="Harapan & inspirasi"
    count={data.myHopes.length}
    employeeId={employeeId}
    section="MY_HOPE"
    comments={comments}
    canComment={canComment}
    onChanged={onChanged}
  >
    {data.myHopes.length === 0 ? (
      <div className="g-card" style={{ padding: 16, color: 'var(--g-color-text-secondary)', fontSize: 13 }}>
        Belum ada catatan My Hope.
      </div>
    ) : (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
        {data.myHopes.map((item) => (
          <div key={item.id} className="g-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <strong style={{ fontSize: 14 }}>{item.judul || '-'}</strong>
              <span className="g-badge g-badge-normal">{item.created_at}</span>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--g-color-text-complementary)' }}>
              {item.isi_harapan || '-'}
            </p>
            <CommentThread
              employeeId={employeeId}
              section="MY_HOPE"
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
