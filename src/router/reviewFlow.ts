const KEY = 'logbook:review-flow';
const MAX_AGE_MS = 8 * 60 * 60 * 1000;

export interface ReviewFlow {
  branchId: number;
  employeeId: number;
  ts: number;
}

export function setReviewFlow(branchId: number, employeeId: number): void {
  try {
    const value: ReviewFlow = {
      branchId: Number(branchId),
      employeeId: Number(employeeId),
      ts: Date.now(),
    };
    sessionStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    // sessionStorage tidak tersedia; guard akan memblokir, server tetap aman.
  }
}

export function clearReviewFlow(): void {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}

export function hasReviewFlow(branchId: number, employeeId: number): boolean {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as ReviewFlow;
    if (!Number.isFinite(Number(parsed.ts)) || Date.now() - Number(parsed.ts) > MAX_AGE_MS) {
      sessionStorage.removeItem(KEY);
      return false;
    }
    return (
      Number(parsed.branchId) === Number(branchId) &&
      Number(parsed.employeeId) === Number(employeeId)
    );
  } catch {
    return false;
  }
}
