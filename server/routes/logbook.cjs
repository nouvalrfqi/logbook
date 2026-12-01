const express = require('express');
const logbook = require('../repositories/logbook.cjs');
const { asyncHandler, attachSession, requireRoles } = require('../middleware.cjs');

const router = express.Router();
router.use(attachSession, requireRoles('STAFF', 'BM'));

const currentUser = (req) => req.session.user;
const idParam = (req) => Number(req.params.id);

const created = (res, data) => res.status(201).json({ status: 'ok', data });
const ok = (res, data) => res.json({ status: 'ok', data });

router.post(
  '/kekuatan-realisasi',
  asyncHandler(async (req, res) => created(res, await logbook.createKekuatan(currentUser(req), req.body)))
);
router.delete(
  '/kekuatan-realisasi/:id',
  asyncHandler(async (req, res) => {
    await logbook.deleteKekuatan(currentUser(req), idParam(req));
    ok(res, { deleted: idParam(req) });
  })
);

router.post(
  '/my-hopes',
  asyncHandler(async (req, res) => created(res, await logbook.createMyHope(currentUser(req), req.body)))
);
router.delete(
  '/my-hopes/:id',
  asyncHandler(async (req, res) => {
    await logbook.deleteMyHope(currentUser(req), idParam(req));
    ok(res, { deleted: idParam(req) });
  })
);

router.post(
  '/dominant-activities',
  asyncHandler(async (req, res) =>
    created(res, await logbook.createDominant(currentUser(req), req.body))
  )
);
router.delete(
  '/dominant-activities/:id',
  asyncHandler(async (req, res) => {
    await logbook.deleteDominant(currentUser(req), idParam(req));
    ok(res, { deleted: idParam(req) });
  })
);

router.post(
  '/personal-targets',
  asyncHandler(async (req, res) =>
    created(res, await logbook.createPersonalTarget(currentUser(req), req.body))
  )
);
router.delete(
  '/personal-targets/:id',
  asyncHandler(async (req, res) => {
    await logbook.deletePersonalTarget(currentUser(req), idParam(req));
    ok(res, { deleted: idParam(req) });
  })
);

router.post(
  '/plan-riil',
  asyncHandler(async (req, res) => created(res, await logbook.createPlanRiil(currentUser(req), req.body)))
);
router.delete(
  '/plan-riil/:id',
  asyncHandler(async (req, res) => {
    await logbook.deletePlanRiil(currentUser(req), idParam(req));
    ok(res, { deleted: idParam(req) });
  })
);

router.post(
  '/rencana-kerja',
  asyncHandler(async (req, res) =>
    created(res, await logbook.createRencanaKerja(currentUser(req), req.body))
  )
);
router.patch(
  '/rencana-kerja/:id/grid',
  asyncHandler(async (req, res) =>
    ok(res, await logbook.setRencanaGrid(currentUser(req), idParam(req), req.body))
  )
);
router.delete(
  '/rencana-kerja/:id',
  asyncHandler(async (req, res) => {
    await logbook.deleteRencanaKerja(currentUser(req), idParam(req));
    ok(res, { deleted: idParam(req) });
  })
);

router.post(
  '/prospek',
  asyncHandler(async (req, res) => created(res, await logbook.createProspek(currentUser(req), req.body)))
);
router.delete(
  '/prospek/:id',
  asyncHandler(async (req, res) => {
    await logbook.deleteProspek(currentUser(req), idParam(req));
    ok(res, { deleted: idParam(req) });
  })
);

module.exports = router;
