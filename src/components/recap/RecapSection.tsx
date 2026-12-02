import React from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { CommentThread } from '../CommentThread';
import { LogbookSection, SupervisoryComment } from '../../types/logbook';
import { useRecapSections } from './RecapSectionsContext';
import { FEATURES } from '../../config/features';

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
}) => {
  const { open, toggle } = useRecapSections();
  const isOpen = Boolean(open[id]);

  return (
    <section
      id={id}
      className="g-card"
      style={{
        scrollMarginTop: 14,
        padding: 0,
        overflow: 'hidden',
      }}
    >
      <button
        type="button"
        className="area-header"
        aria-expanded={isOpen}
        aria-controls={`${id}-content`}
        onClick={() => toggle(id)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          width: '100%',
          padding: '12px 14px',
          border: 'none',
          borderRadius: 0,
          background: 'transparent',
          cursor: 'pointer',
          fontFamily: 'inherit',
          color: 'inherit',
          textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', minWidth: 0 }}>
          {isOpen ? (
            <ChevronDown size={15} style={{ flexShrink: 0 }} />
          ) : (
            <ChevronRight size={15} style={{ flexShrink: 0 }} />
          )}
          <span style={{ fontSize: 16, fontWeight: 700 }}>{title}</span>
          <span className="g-badge g-badge-brand">{count}</span>
          {subtitle && (
            <span style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>{subtitle}</span>
          )}
        </div>
        <span style={{ fontSize: 11, color: 'var(--g-color-text-secondary)', flexShrink: 0 }}>
          {isOpen ? 'Tutup' : 'Buka'}
        </span>
      </button>

      {isOpen && (
        <div
          id={`${id}-content`}
          className="accordion-body"
          style={{
            borderTop: '1px solid var(--g-color-line-generic)',
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            background: 'var(--g-color-base-generic)',
          }}
        >
          {FEATURES.sectionComments && (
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
          )}

          {children}
        </div>
      )}
    </section>
  );
};
