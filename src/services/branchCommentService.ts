import { apiRequest } from './api';
import { BranchComment } from '../types/logbook';

interface ListResponse {
  status: string;
  comments: BranchComment[];
}

interface SaveResponse {
  status: string;
  comment: BranchComment;
}

export const branchCommentService = {
  async list(branchId: number): Promise<BranchComment[]> {
    const json = await apiRequest<ListResponse>(`/api/branch-comments?branchId=${branchId}`);
    return json.comments;
  },

  async save({ branchId, body }: { branchId: number; body: string }): Promise<BranchComment> {
    const json = await apiRequest<SaveResponse>('/api/branch-comments', {
      method: 'POST',
      body: JSON.stringify({ branchId, body }),
    });
    return json.comment;
  },
};
