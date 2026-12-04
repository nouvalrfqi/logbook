const express = require('express');
const scope = require('../scope.cjs');
const usersRepo = require('../repositories/users.cjs');
const orgRepo = require('../repositories/org.cjs');
const logbook = require('../repositories/logbook.cjs');
const commentsRepo = require('../repositories/comments.cjs');
const branchCommentsRepo = require('../repositories/branchComments.cjs');
const { capabilities } = require('../authz.cjs');
const { asyncHandler, attachSession } = require('../middleware.cjs');

const router = express.Router();

async function buildSnapshot(user) {
  const employeeIds = await scope.employeeIdsFor(user);
  const branchIds = scope.branchIdsFor(user);

  const [
    master,
    areas,
    branches,
    kekuatanRealisasi,
    myHopes,
    dominantActivities,
    personalTargets,
    planRealisasiLogs,
    rencanaKerjaTahunan,
    prospekItems,
    comments,
    kekuatanTanggapan,
    branchComments,
  ] = await Promise.all([
    logbook.listMaster(),
    orgRepo.listAreas(),
    orgRepo.listBranches(),
    logbook.listKekuatan(employeeIds),
    logbook.listMyHopes(employeeIds),
    logbook.listDominant(employeeIds),
    logbook.listPersonalTargets(employeeIds),
    logbook.listPlanRiil(employeeIds),
    logbook.listRencanaKerja(employeeIds),
    logbook.listProspek(employeeIds),
    commentsRepo.listComments({ employeeIds }),
    commentsRepo.listKekuatanTanggapan(employeeIds),
    branchCommentsRepo.listBranchComments({ branchIds }),
  ]);

  let userRows;
  if (user.role === 'RCEO' || user.role === 'ADMIN') {
    userRows = await usersRepo.listAll();
  } else {
    const visible = new Set(Array.isArray(employeeIds) ? employeeIds : []);
    visible.add(Number(user.id));
    comments.forEach((comment) => {
      visible.add(Number(comment.employee_id));
      visible.add(Number(comment.reviewer_id));
    });
    userRows = await usersRepo.listByIds([...visible]);
  }

  return {
    users: userRows.map(usersRepo.toPublicUser),
    areas,
    branches,
    kekuatanMaster: master,
    kekuatanRealisasi,
    kekuatanTanggapan,
    comments,
    branchComments,
    myHopes,
    dominantActivities,
    personalTargets,
    planRealisasiLogs,
    rencanaKerjaTahunan,
    prospekItems,
    capabilities: capabilities(user.role),
  };
}

router.get(
  '/',
  attachSession,
  asyncHandler(async (req, res) => {
    res.json({ status: 'ok', data: await buildSnapshot(req.session.user) });
  })
);

module.exports = router;
module.exports.buildSnapshot = buildSnapshot;
