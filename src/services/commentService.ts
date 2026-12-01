import { apiRequest, jsonBody } from './api';
import { LogbookSection, SupervisoryComment } from '../types/logbook';

interface ListResponse {
  status: string;
  comments: SupervisoryComment[];
}

interface CreateResponse {
  status: string;
  comment: SupervisoryComment;
}

export const commentService = {
  async list(employeeId: number, section?: LogbookSection, recordId?: number | null) {
    const params = new URLSearchParams({ employeeId: String(employeeId) });
    if (section) params.set('section', section);
    if (recordId !== undefined && recordId !== null) params.set('recordId', String(recordId));
    const json = await apiRequest<ListResponse>(`/api/comments?${params.toString()}`);
    return json.comments;
  },

  async create(input: {
    employeeId: number;
    section: LogbookSection;
    recordId?: number | null;
    body: string;
  }) {
    const json = await apiRequest<CreateResponse>(
      '/api/comments',
      jsonBody({
        employeeId: input.employeeId,
        section: input.section,
        recordId: input.recordId ?? null,
        body: input.body,
      })
    );
    return json.comment;
  },
};
