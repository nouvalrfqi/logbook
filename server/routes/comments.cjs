const express = require('express');
const http = require('../httpUtils.cjs');
const commentsRepo = require('../repositories/comments.cjs');
const monitoring = require('../repositories/monitoring.cjs');
const { asyncHandler, attachSession } = require('../middleware.cjs');

const router = express.Router();
router.use(attachSession);

async function assertCanRead(user, employeeId) {
  if (user.role === 'STAFF') {
    if (employeeId !== Number(user.id)) throw new http.HttpError(403, 'Akses ditolak.');
    return;
  }
  if (user.role === 'BM' || user.role === 'RCEO') {
    const target = await monitoring.resolveTarget(user, employeeId);
    if (!target) throw new http.HttpError(403, 'Akses ditolak.');
    return;
  }
  throw new http.HttpError(403, 'Akses ditolak.');
}

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const employeeId = Number(req.query.employeeId);
    if (!employeeId) throw new http.HttpError(400, 'employeeId wajib diisi.');
    await assertCanRead(req.session.user, employeeId);

    const comments = await commentsRepo.listComments({
      employeeIds: [employeeId],
      section: req.query.section ? String(req.query.section) : undefined,
      recordId: req.query.recordId !== undefined ? Number(req.query.recordId) : undefined,
    });
    res.json({ status: 'ok', comments });
  })
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const reviewer = req.session.user;
    if (reviewer.role !== 'BM' && reviewer.role !== 'RCEO') {
      throw new http.HttpError(403, 'Akses ditolak.');
    }
    const { employeeId, section, recordId, body } = req.body || {};
    const targetId = Number(employeeId);
    if (!targetId) throw new http.HttpError(400, 'employeeId wajib diisi.');
    const target = await monitoring.resolveTarget(reviewer, targetId);
    if (!target) throw new http.HttpError(403, 'Tidak dapat menanggapi pegawai ini.');

    const comment = await commentsRepo.createComment({
      employeeId: targetId,
      reviewerId: Number(reviewer.id),
      section: String(section || ''),
      recordId: recordId === undefined || recordId === null ? null : Number(recordId),
      body,
    });
    res.status(201).json({ status: 'ok', comment });
  })
);

module.exports = router;
