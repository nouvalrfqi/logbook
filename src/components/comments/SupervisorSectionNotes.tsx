import React from 'react';
import { CommentThread } from '../CommentThread';
import { LogbookSection, SupervisoryComment } from '../../types/logbook';
import { commentsFor } from '../../utils/supervisorComments';
import { FEATURES } from '../../config/features';

interface Props {
  employeeId: number;
  section: LogbookSection;
  comments: SupervisoryComment[];
}

export const SupervisorSectionNotes: React.FC<Props> = ({ employeeId, section, comments }) => {
  if (!FEATURES.sectionComments) return null;

  const items = commentsFor(comments, section, null, employeeId);
  if (items.length === 0) return null;

  return (
    <div
      className="g-card"
      style={{
        padding: 12,
        borderLeft: '4px solid var(--g-color-base-brand)',
      }}
    >
      <CommentThread
        employeeId={employeeId}
        section={section}
        recordId={null}
        comments={comments}
        canComment={false}
        onCreated={() => undefined}
        label="Catatan Atasan / RCEO untuk section ini"
      />
    </div>
  );
};
