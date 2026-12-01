import React from 'react';
import { CommentThread } from '../CommentThread';
import { LogbookSection, SupervisoryComment } from '../../types/logbook';

interface RecapSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  count: number;
  employeeId: number;
  section: LogbookSection;
  comments: SupervisoryComment[];
  canComment: boolean;
  onChanged: () => void;
  children: React.ReactNode;
}

export const RecapSection: React.FC<RecapSectionProps> = ({
  id,
  title,
  subtitle,
  count,
  employeeId,
  section,
  comments,
  canComment,
  onChanged,
  children,
}) => (
  <section
    id={id}
    style={{
      scrollMarginTop: 84,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{title}</h3>
      <span className="g-badge g-badge-brand">{count}</span>
      {subtitle && (
        <span style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>{subtitle}</span>
      )}
    </div>

    <div className="g-card" style={{ padding: '10px 12px' }}>
      <CommentThread
        employeeId={employeeId}
        section={section}
        recordId={null}
        comments={comments}
        canComment={canComment}
        onCreated={onChanged}
        label="Catatan Section"
        collapsible
      />
    </div>

    {children}
  </section>
);
