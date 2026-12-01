const express = require('express');
const config = require('../config.cjs');
const auth = require('../auth.cjs');
const http = require('../httpUtils.cjs');
const usersRepo = require('../repositories/users.cjs');
const loginService = require('../loginService.cjs');
const { asyncHandler, attachSession } = require('../middleware.cjs');

const router = express.Router();
const INVALID_CREDENTIALS = 'NIP atau password tidak valid.';

router.get(
  '/status',
  asyncHandler(async (req, res) => {
    const needsSetup =
      config.isSetupConfigured() &&
      (await usersRepo.needsAdminSetup(config.isUsablePasswordHash));
    res.json({ status: 'ok', needsSetup });
  })
);

router.post(
  '/login',
  asyncHandler(async (req, res) => {
    if (!http.checkRateLimit(`login:${http.clientIp(req)}`, { windowMs: 60_000, max: 10 })) {
      throw new http.HttpError(429, 'Terlalu banyak percobaan. Coba lagi nanti.');
    }
    const { nip, password } = req.body || {};
    if (typeof nip !== 'string' || typeof password !== 'string' || !nip.trim() || !password) {
      throw new http.HttpError(400, 'NIP dan password wajib diisi.');
    }
    if (nip.length > 100 || password.length > 200) {
      throw new http.HttpError(400, 'Data permintaan tidak valid.');
    }

    const userRow = await usersRepo.findByNip(nip.trim());
    const authenticated = await loginService.verifyLoginCredentials(userRow, password);
    if (!authenticated) throw new http.HttpError(401, INVALID_CREDENTIALS);

    const user = usersRepo.toPublicUser(await usersRepo.findById(userRow.id));
    const token = auth.createSession(user);
    res.setHeader(
      'Set-Cookie',
      auth.serializeSessionCookie(token, { secure: http.isSecureRequest(req) })
    );
    res.json({ status: 'ok', user });
  })
);

router.post('/logout', (req, res) => {
  res.setHeader('Set-Cookie', auth.clearSessionCookie({ secure: http.isSecureRequest(req) }));
  res.json({ status: 'ok' });
});

router.get('/me', attachSession, (req, res) => {
  res.json({ status: 'ok', user: req.session.user });
});

router.post(
  '/setup',
  asyncHandler(async (req, res) => {
    if (!http.checkRateLimit(`setup:${http.clientIp(req)}`, { windowMs: 60_000, max: 5 })) {
      throw new http.HttpError(429, 'Terlalu banyak percobaan. Coba lagi nanti.');
    }
    const { nip, password, setupToken } = req.body || {};
    if (typeof nip !== 'string' || typeof password !== 'string' || typeof setupToken !== 'string') {
      throw new http.HttpError(400, 'Data permintaan tidak lengkap.');
    }
    if (password.length < 8 || password.length > 200) {
      throw new http.HttpError(400, 'Password minimal 8 karakter.');
    }
    if (!config.isSetupConfigured()) {
      throw new http.HttpError(403, 'Setup awal tidak tersedia.');
    }
    if (!config.isSetupNip(nip) || !config.verifySetupToken(setupToken)) {
      throw new http.HttpError(401, INVALID_CREDENTIALS);
    }
    if (!(await usersRepo.needsAdminSetup(config.isUsablePasswordHash))) {
      throw new http.HttpError(403, 'Setup awal sudah ditutup.');
    }

    const existing = await usersRepo.findByNip(nip.trim());
    if (existing && existing.role !== 'ADMIN') {
      throw new http.HttpError(401, INVALID_CREDENTIALS);
    }

    const passwordHash = config.hashPassword(password);
    let userId;
    if (existing) {
      await usersRepo.updateUser(existing.id, { password_hash: passwordHash, active: true });
      userId = Number(existing.id);
    } else {
      userId = await usersRepo.createUser(
        {
          nip,
          nama: 'Administrator',
          jabatan: 'Administrator',
          role: 'ADMIN',
          branch_id: null,
          semboyan_cabang: '',
        },
        passwordHash
      );
    }

    const user = usersRepo.toPublicUser(await usersRepo.findById(userId));
    const token = auth.createSession(user);
    res.setHeader(
      'Set-Cookie',
      auth.serializeSessionCookie(token, { secure: http.isSecureRequest(req) })
    );
    res.json({ status: 'ok', user });
  })
);

module.exports = router;
