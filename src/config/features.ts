/**
 * Feature flag build-time. Default OFF bila env tidak diset.
 * PRODUCTION: lihat PRODUCTION-CHECKLIST.md — tanyakan ke client sebelum mengaktifkan.
 */
export function isSectionCommentsEnabled(value: string | undefined): boolean {
  return value === 'true';
}

export const FEATURES = {
  sectionComments: isSectionCommentsEnabled(import.meta.env.VITE_ENABLE_SECTION_COMMENTS),
} as const;
