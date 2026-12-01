const express = require('express');
const config = require('../config.cjs');
const http = require('../httpUtils.cjs');
const usersRepo = require('../repositories/users.cjs');
const orgRepo = require('../repositories/org.cjs');
const { asyncHandler, attachSession, requireRoles } = require('../middleware.cjs');

const router = express.Router();
router.use(attachSession, requireRoles('ADMIN'));

const validRoles = ['STAFF', 'BM', 'RCEO', 'ADMIN'];

// ------------------------------------------------------------------ users
router.get(
  '/users',
  asyncHandler(async (req, res) => {
    const rows = await usersRepo.listAll();
    res.json({ status: 'ok', users: rows.map(usersRepo.toPublicUser) });
  })
);

router.post(
  '/users',
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const password = String(body.password || '');
    if (password.length < 6 || password.length > 200) throw new Error('PASSWORD_TERLALU_PENDEK');
    const role = String(body.role || '').toUpperCase();
    if (!validRoles.includes(role)) throw new Error('ROLE_TIDAK_VALID');

    const id = await usersRepo.createUser(
      {
        nip: body.nip,
        nama: body.nama,
        jabatan: body.jabatan,
        role,
        branch_id: body.branch_id,
        semboyan_cabang: body.semboyan_cabang,
      },
      config.hashPassword(password)
    );
    res.status(201).json({ status: 'ok', id });
  })
);

router.patch(
  '/users/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const body = req.body || {};
    const patch = {};

    if (body.nama !== undefined) patch.nama = body.nama;
    if (body.jabatan !== undefined) patch.jabatan = body.jabatan;
    if (body.semboyan_cabang !== undefined) patch.semboyan_cabang = body.semboyan_cabang;
    if (body.branch_id !== undefined) patch.branch_id = body.branch_id;
    if (body.role !== undefined) {
      const role = String(body.role).toUpperCase();
      if (!validRoles.includes(role)) throw new Error('ROLE_TIDAK_VALID');
      if (id === Number(req.session.user.id) && role !== 'ADMIN') {
        throw new http.HttpError(403, 'Tidak dapat menurunkan role akun sendiri.');
      }
      patch.role = role;
    }
    if (body.active !== undefined) {
      if (typeof body.active !== 'boolean') throw new http.HttpError(400, 'Status tidak valid.');
      if (id === Number(req.session.user.id) && !body.active) {
        throw new http.HttpError(403, 'Tidak dapat menonaktifkan akun sendiri.');
      }
      patch.active = body.active;
    }
    if (body.password !== undefined) {
      const password = String(body.password || '');
      if (password.length < 6 || password.length > 200) throw new Error('PASSWORD_TERLALU_PENDEK');
      patch.password_hash = config.hashPassword(password);
    }

    await usersRepo.updateUser(id, patch);
    const user = usersRepo.toPublicUser(await usersRepo.findById(id));
    res.json({ status: 'ok', user });
  })
);

// ------------------------------------------------------------------ areas
router.get(
  '/areas',
  asyncHandler(async (req, res) => {
    res.json({ status: 'ok', areas: await orgRepo.listAreas() });
  })
);
router.post(
  '/areas',
  asyncHandler(async (req, res) => {
    res.status(201).json({ status: 'ok', area: await orgRepo.createArea(req.body?.name) });
  })
);
router.patch(
  '/areas/:id',
  asyncHandler(async (req, res) => {
    res.json({ status: 'ok', area: await orgRepo.updateArea(Number(req.params.id), req.body?.name) });
  })
);
router.delete(
  '/areas/:id',
  asyncHandler(async (req, res) => {
    await orgRepo.deleteArea(Number(req.params.id));
    res.json({ status: 'ok' });
  })
);

// ------------------------------------------------------------------ branches
router.get(
  '/branches',
  asyncHandler(async (req, res) => {
    res.json({ status: 'ok', branches: await orgRepo.listBranches() });
  })
);
router.post(
  '/branches',
  asyncHandler(async (req, res) => {
    res.status(201).json({ status: 'ok', branch: await orgRepo.createBranch(req.body || {}) });
  })
);
router.patch(
  '/branches/:id',
  asyncHandler(async (req, res) => {
    res.json({
      status: 'ok',
      branch: await orgRepo.updateBranch(Number(req.params.id), req.body || {}),
    });
  })
);
router.delete(
  '/branches/:id',
  asyncHandler(async (req, res) => {
    await orgRepo.deleteBranch(Number(req.params.id));
    res.json({ status: 'ok' });
  })
);

module.exports = router;
