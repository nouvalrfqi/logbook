const express = require('express');
const http = require('../httpUtils.cjs');
const repo = require('../repositories/branchComments.cjs');
const { asyncHandler, attachSession } = require('../middleware.cjs');

const router = express.Router();
router.use(attachSession);

function assertCanRead(user, branchId) {
  if (user.role === 'RCEO') return;
  if (user.role === 'BM' || user.role === 'STAFF') {
    if (Number(user.branch_id) === Number(branchId)) return;
    throw new http.HttpError(403, 'Akses ditolak.');
  }
  throw new http.HttpError(403, 'Akses ditolak.');
}

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const branchId = Number(req.query.branchId);
    if (!branchId) throw new http.HttpError(400, 'Cabang wajib diisi.');
    assertCanRead(req.session.user, branchId);

    const comments = await repo.listBranchComments({ branchIds: [branchId] });
    res.json({ status: 'ok', comments });
  })
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const user = req.session.user;
    if (user.role !== 'RCEO') {
      throw new http.HttpError(403, 'Hanya RCEO yang dapat memberi catatan cabang.');
    }

    const { branchId, body } = req.body || {};
    const comment = await repo.createBranchComment({
      branchId,
      reviewerId: Number(user.id),
      body,
    });
    res.status(201).json({ status: 'ok', comment });
  })
);

module.exports = router;
