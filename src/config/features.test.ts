import { describe, expect, it } from 'vitest';
import { isSectionCommentsEnabled } from './features';

describe('isSectionCommentsEnabled', () => {
  it('default OFF bila env kosong', () => {
    expect(isSectionCommentsEnabled(undefined)).toBe(false);
    expect(isSectionCommentsEnabled('')).toBe(false);
  });

  it('OFF untuk nilai selain true', () => {
    expect(isSectionCommentsEnabled('false')).toBe(false);
    expect(isSectionCommentsEnabled('1')).toBe(false);
  });

  it('ON hanya untuk string true', () => {
    expect(isSectionCommentsEnabled('true')).toBe(true);
  });
});
