const http = require('./httpUtils.cjs');
const usersRepo = require('./repositories/users.cjs');

/**
 * Validasi sesi terhadap data kanonik di PostgreSQL pada setiap permintaan.
 * Token sesi ditandatangani, tetapi role/status bisa berubah setelah token
 * diterbitkan. Memuat ulang user dari DB mencegah session lama memakai role
 * yang sudah dicabut.
 */
async function requireActiveSession(req, options = {}) {
  const session = http.requireSession(req, options);
  const userRow = await usersRepo.findById(session.uid);
  if (!userRow || !userRow.active || Number(userRow.id) !== Number(session.uid)) {
    throw new http.HttpError(401, 'Sesi tidak valid. Silakan login kembali.');
  }
  const user = usersRepo.toPublicUser(userRow);
  return { ...session, role: user.role, user, userRow };
}

module.exports = { requireActiveSession };
