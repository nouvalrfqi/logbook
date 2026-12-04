import React from 'react';
import { Megaphone } from 'lucide-react';
import { BranchComment } from '../../types/logbook';
import { formatTanggapanDate } from '../../utils/tanggapan';

interface Props {
  comments: BranchComment[];
  branchName?: string;
  showEmpty?: boolean;
}

export const BranchCommentCard: React.FC<Props> = ({ comments, branchName, showEmpty = false }) => {
  if (comments.length === 0 && !showEmpty) return null;

  return (
    <div
      className="g-card"
      style={{
        padding: 14,
        borderLeft: '4px solid var(--g-color-base-brand)',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700 }}>
        <Megaphone size={16} />
        Catatan RCEO untuk Cabang {branchName || ''}
      </div>

      {comments.length === 0 ? (
        <div style={{ fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>
          Belum ada catatan general dari RCEO untuk cabang ini.
        </div>
      ) : (
        comments.map((comment) => (
          <div
            key={comment.id}
            style={{
              padding: '10px 12px',
              borderRadius: 8,
              background: 'var(--g-color-base-generic)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 13 }}>{comment.body}</div>
            <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>
              {comment.reviewer_name || 'RCEO'}
              {comment.reviewer_role ? ` • ${comment.reviewer_role}` : ''} •{' '}
              {formatTanggapanDate(comment.created_at)}
              {comment.edited ? ' • diedit' : ''}
            </div>
          </div>
        ))
      )}
    </div>
  );
};
