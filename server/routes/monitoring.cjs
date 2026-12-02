const express = require('express');
const http = require('../httpUtils.cjs');
const monitoring = require('../repositories/monitoring.cjs');
const logbook = require('../repositories/logbook.cjs');
const commentsRepo = require('../repositories/comments.cjs');
const { asyncHandler, attachSession, requireRoles } = require('../middleware.cjs');

const router = express.Router();
router.use(attachSession, requireRoles('BM', 'RCEO'));

router.get(
  '/org',
  asyncHandler(async (req, res) => {
    res.json({ status: 'ok', areas: await monitoring.listOrgTree(req.session.user) });
  })
);

router.get(
  '/employees',
  asyncHandler(async (req, res) => {
    const targets = await monitoring.listTargets(req.session.user);
    res.json({ status: 'ok', employees: targets });
  })
);

router.get(
  '/employees/:id/logbook',
  asyncHandler(async (req, res) => {
    const targetId = Number(req.params.id);
    const target = await monitoring.resolveTarget(req.session.user, targetId);
    if (!target) throw new http.HttpError(403, 'Tidak dapat memantau pegawai ini.');

    const ids = [targetId];
    const [master, kekuatan, hopes, dominant, targets, plans, rencana, prospek, comments] =
      await Promise.all([
        logbook.listMaster(),
        logbook.listKekuatan(ids),
        logbook.listMyHopes(ids),
        logbook.listDominant(ids),
        logbook.listPersonalTargets(ids),
        logbook.listPlanRiil(ids),
        logbook.listRencanaKerja(ids),
        logbook.listProspek(ids),
        commentsRepo.listComments({ employeeIds: ids }),
      ]);

    res.json({
      status: 'ok',
      employee: target,
      data: {
        kekuatanMaster: master,
        kekuatanRealisasi: kekuatan,
        myHopes: hopes,
        dominantActivities: dominant,
        personalTargets: targets,
        planRealisasiLogs: plans,
        rencanaKerjaTahunan: rencana,
        prospekItems: prospek,
      },
      comments,
    });
  })
);

module.exports = router;
