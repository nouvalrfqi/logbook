const express = require('express');
const logbook = require('../repositories/logbook.cjs');
const usersRepo = require('../repositories/users.cjs');
const { asyncHandler, attachSession } = require('../middleware.cjs');

const router = express.Router();

router.patch(
  '/',
  attachSession,
  asyncHandler(async (req, res) => {
    const { nama, jabatan, semboyan_cabang } = req.body || {};
    await logbook.updateProfile(req.session.user.id, { nama, jabatan, semboyan_cabang });
    const user = usersRepo.toPublicUser(await usersRepo.findById(req.session.user.id));
    res.json({ status: 'ok', user });
  })
);

module.exports = router;
