import { LogbookSection, SupervisoryComment } from '../types/logbook';

/**
 * Filter komentar berdasarkan section/record. employeeId wajib untuk halaman
 * milik staff/BM karena snapshot BM juga memuat komentar staff satu cabang.
 */
export function commentsFor(
  comments: SupervisoryComment[],
  section: LogbookSection,
  recordId: number | null,
  employeeId?: number
): SupervisoryComment[] {
  return comments.filter((comment) => {
    if (comment.section !== section) return false;
    if ((comment.record_id ?? null) !== (recordId ?? null)) return false;
    if (employeeId !== undefined && Number(comment.employee_id) !== Number(employeeId)) return false;
    return true;
  });
}

export function commentsForEmployee(
  comments: SupervisoryComment[],
  employeeId: number
): SupervisoryComment[] {
  return comments.filter((comment) => Number(comment.employee_id) === Number(employeeId));
}
