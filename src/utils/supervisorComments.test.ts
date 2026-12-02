import { describe, expect, it } from 'vitest';
import { commentsFor, commentsForEmployee } from './supervisorComments';
import { SupervisoryComment } from '../types/logbook';

const makeComment = (overrides: Partial<SupervisoryComment>): SupervisoryComment => ({
  id: 1,
  employee_id: 1,
  reviewer_id: 2,
  reviewer_name: 'Reviewer',
  reviewer_role: 'BM',
  section: 'MY_HOPE',
  record_id: 10,
  body: 'Komentar',
  created_at: '2026-01-01',
  updated_at: '',
  edited: false,
  ...overrides,
});

describe('supervisorComments', () => {
  const comments = [
    makeComment({ id: 1, employee_id: 1, record_id: 10 }),
    makeComment({ id: 2, employee_id: 1, record_id: 11 }),
    makeComment({ id: 3, employee_id: 1, record_id: null }),
    makeComment({ id: 4, employee_id: 2, record_id: 10 }),
    makeComment({ id: 5, employee_id: 1, section: 'PROSPEK', record_id: 10 }),
  ];

  it('filters by section and record', () => {
    expect(commentsFor(comments, 'MY_HOPE', 10).map((c) => c.id)).toEqual([1, 4]);
  });

  it('filters section-level comments with recordId null', () => {
    expect(commentsFor(comments, 'MY_HOPE', null).map((c) => c.id)).toEqual([3]);
  });

  it('filters by employee when provided', () => {
    expect(commentsFor(comments, 'MY_HOPE', 10, 1).map((c) => c.id)).toEqual([1]);
  });

  it('returns all comments for an employee', () => {
    expect(commentsForEmployee(comments, 1).map((c) => c.id)).toEqual([1, 2, 3, 5]);
  });
});
