import { Role } from '../types/logbook';

export const ROLE_LABELS: Record<Role, string> = {
  STAFF: 'Staff',
  BM: 'Branch Manager',
  RCEO: 'RCEO',
  ADMIN: 'Administrator',
};

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  STAFF: 'Mengisi dan mengelola logbook pribadi.',
  BM: 'Mengisi logbook pribadi serta memantau dan memberi komentar ke Staff di cabangnya.',
  RCEO: 'Memantau seluruh cabang dan memberi komentar supervisi.',
  ADMIN: 'Mengelola akun, role, Area, dan Branch. Tidak mengisi logbook.',
};

export const ROLE_CAPABILITIES: Record<Role, string[]> = {
  STAFF: ['logbook.write', 'logbook.readOwn'],
  BM: ['logbook.write', 'logbook.readOwn', 'monitoring.read', 'comment.write'],
  RCEO: ['monitoring.read', 'comment.write'],
  ADMIN: ['admin.users', 'admin.org'],
};

export function roleCapabilities(role: Role | undefined | null): string[] {
  if (!role) return [];
  return ROLE_CAPABILITIES[role] || [];
}

export function roleLabel(role: Role): string {
  return ROLE_LABELS[role] || role;
}

export function isStaffLike(role: Role | undefined | null): boolean {
  return role === 'STAFF' || role === 'BM';
}
