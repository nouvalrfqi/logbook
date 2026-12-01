const config = require('./config.cjs');
const usersRepo = require('./repositories/users.cjs');

/**
 * Verifikasi kredensial login dan menaikkan verifier legacy setelah login
 * berhasil. Fungsi ini sengaja tidak pernah mengembalikan hash/plaintext.
 */
async function verifyLoginCredentials(userRow, password) {
  if (!userRow || !userRow.active) return false;

  const stored = config.normalizePasswordHash(userRow.password_hash);
  if (!config.isUsablePasswordHash(stored)) return false;

  const verification = config.verifyPassword(password, stored);
  if (!verification.ok) return false;

  if (verification.needsUpgrade) {
    const upgraded = config.hashPassword(password);
    await usersRepo.updatePasswordHash(userRow.id, upgraded);
  }
  return true;
}

module.exports = { verifyLoginCredentials };
