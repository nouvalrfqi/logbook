const crypto = require('crypto');
const { getSessionSecret } = require('./config.cjs');

const COOKIE_NAME = 'bsi_logbook_session';
const SESSION_TTL_SECONDS = 8 * 60 * 60;

function encodePayload(payload) {
  return Buffer.from(JSON.stringify(payload)).toString('base64url');
}

function signPayload(encodedPayload, secret) {
  return crypto.createHmac('sha256', secret).update(encodedPayload).digest('base64url');
}

function createSession(user, options = {}) {
  const nowMs = options.nowMs === undefined ? Date.now() : options.nowMs;
  const secret = options.secret || getSessionSecret();
  const issuedAt = Math.floor(nowMs / 1000);
  const payload = {
    uid: Number(user.id),
    nip: String(user.nip || ''),
    role: String(user.role || 'STAFF'),
    iat: issuedAt,
    exp: issuedAt + SESSION_TTL_SECONDS,
  };
  const encoded = encodePayload(payload);
  return `${encoded}.${signPayload(encoded, secret)}`;
}

function verifySession(token, options = {}) {
  if (typeof token !== 'string' || token.length === 0) return null;
  const [encoded, signature] = token.split('.');
  if (!encoded || !signature) return null;

  const secret = options.secret || getSessionSecret();
  const expected = signPayload(encoded, secret);
  const actualBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);
  if (actualBytes.length !== expectedBytes.length) return null;
  if (!crypto.timingSafeEqual(actualBytes, expectedBytes)) return null;

  let payload;
  try {
    payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return null;
  }

  const nowSec = Math.floor(
    (options.nowMs === undefined ? Date.now() : options.nowMs) / 1000
  );
  if (!Number.isFinite(payload.exp) || nowSec >= payload.exp) return null;
  if (!Number.isFinite(payload.uid)) return null;

  return payload;
}

function serializeSessionCookie(token, options = {}) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (options.secure) parts.push('Secure');
  return parts.join('; ');
}

function clearSessionCookie(options = {}) {
  const parts = [`${COOKIE_NAME}=`, 'Path=/', 'HttpOnly', 'SameSite=Strict', 'Max-Age=0'];
  if (options.secure) parts.push('Secure');
  return parts.join('; ');
}

function parseCookies(header) {
  const result = {};
  if (typeof header !== 'string' || header.length === 0) return result;
  for (const part of header.split(';')) {
    const separator = part.indexOf('=');
    if (separator === -1) continue;
    const key = part.slice(0, separator).trim();
    if (!key) continue;
    result[key] = part.slice(separator + 1).trim();
  }
  return result;
}

function getSessionFromRequest(req, options = {}) {
  const cookies = parseCookies(req && req.headers ? req.headers.cookie : '');
  const raw = cookies[COOKIE_NAME];
  if (!raw) return null;
  let token;
  try {
    token = decodeURIComponent(raw);
  } catch {
    return null;
  }
  return verifySession(token, options);
}

module.exports = {
  COOKIE_NAME,
  SESSION_TTL_SECONDS,
  clearSessionCookie,
  createSession,
  getSessionFromRequest,
  parseCookies,
  serializeSessionCookie,
  verifySession,
};
