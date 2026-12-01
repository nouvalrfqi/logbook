const ROLE_LABELS = {
  STAFF: 'Staff',
  BM: 'Branch Manager',
  RCEO: 'RCEO',
  ADMIN: 'Administrator',
};

const ROLE_CAPABILITIES = {
  STAFF: ['logbook.write', 'logbook.readOwn'],
  BM: ['logbook.write', 'logbook.readOwn', 'monitoring.read', 'comment.write'],
  RCEO: ['monitoring.read', 'comment.write'],
  ADMIN: ['admin.users', 'admin.org'],
};

function roleLabel(role) {
  return ROLE_LABELS[role] || String(role || '');
}

function capabilities(role) {
  return ROLE_CAPABILITIES[role] || [];
}

function canWriteOwnLogbook(role) {
  return role === 'STAFF' || role === 'BM';
}

function canMonitor(role) {
  return role === 'BM' || role === 'RCEO';
}

function canComment(role) {
  return role === 'BM' || role === 'RCEO';
}

function isAdmin(role) {
  return role === 'ADMIN';
}

/**
 * Seorang reviewer boleh memantau/mengomentari target bila:
 * - RCEO: semua STAFF dan BM (bukan dirinya sendiri)
 * - BM: STAFF di cabang yang sama
 */
function canReviewEmployee(reviewer, target) {
  if (!reviewer || !target) return false;
  if (Number(reviewer.id) === Number(target.id)) return false;
  if (reviewer.role === 'RCEO') {
    return target.role === 'STAFF' || target.role === 'BM';
  }
  if (reviewer.role === 'BM') {
    return (
      target.role === 'STAFF' &&
      Number(target.branch_id) === Number(reviewer.branch_id) &&
      target.branch_id !== null &&
      target.branch_id !== undefined
    );
  }
  return false;
}

module.exports = {
  ROLE_LABELS,
  ROLE_CAPABILITIES,
  roleLabel,
  capabilities,
  canWriteOwnLogbook,
  canMonitor,
  canComment,
  isAdmin,
  canReviewEmployee,
};
