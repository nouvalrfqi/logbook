import React from 'react';
import { CommentThread } from '../CommentThread';
import { LogbookSection, SupervisoryComment } from '../../types/logbook';
import { commentsFor } from '../../utils/supervisorComments';

interface Props {
  employeeId: number;
  section: LogbookSection;
  recordId: number;
  comments: SupervisoryComment[];
}

export const RecordComments: React.FC<Props> = ({ employeeId, section, recordId, comments }) => {
  const items = commentsFor(comments, section, recordId, employeeId);
  if (items.length === 0) return null;

  return (
    <CommentThread
      employeeId={employeeId}
      section={section}
      recordId={recordId}
      comments={comments}
      canComment={false}
      onCreated={() => undefined}
      label="Komentar Atasan"
      collapsible
    />
  );
};
