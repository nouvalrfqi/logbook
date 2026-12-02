import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clearReviewFlow, hasReviewFlow, setReviewFlow } from './reviewFlow';

describe('reviewFlow', () => {
  beforeEach(() => {
    clearReviewFlow();
    vi.useRealTimers();
  });

  it('mengizinkan akses setelah alur cabang -> pegawai diset', () => {
    setReviewFlow(4, 7);
    expect(hasReviewFlow(4, 7)).toBe(true);
  });

  it('menolak kombinasi branch/employee yang berbeda', () => {
    setReviewFlow(4, 7);
    expect(hasReviewFlow(4, 8)).toBe(false);
    expect(hasReviewFlow(5, 7)).toBe(false);
  });

  it('menolak jika belum ada alur', () => {
    expect(hasReviewFlow(4, 7)).toBe(false);
  });

  it('menolak flag yang kedaluwarsa (>8 jam)', () => {
    vi.useFakeTimers();
    setReviewFlow(4, 7);
    vi.advanceTimersByTime(9 * 60 * 60 * 1000);
    expect(hasReviewFlow(4, 7)).toBe(false);
    vi.useRealTimers();
  });

  it('clear menghapus flag', () => {
    setReviewFlow(4, 7);
    clearReviewFlow();
    expect(hasReviewFlow(4, 7)).toBe(false);
  });
});
