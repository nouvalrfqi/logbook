const auth = require('./auth.cjs');

class HttpError extends Error {
  constructor(statusCode, publicMessage) {
    super(publicMessage);
    this.statusCode = statusCode;
    this.publicMessage = publicMessage;
  }
}

function sendJson(res, statusCode, payload, headers = {}) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  Object.entries(headers).forEach(([name, value]) => res.setHeader(name, value));
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let failed = false;

    req.on('data', (chunk) => {
      if (failed) return;
      size += chunk.length;
      if (size > maxBytes) {
        failed = true;
        reject(new HttpError(413, 'Permintaan terlalu besar.'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('error', () => {
      if (failed) return;
      failed = true;
      reject(new HttpError(400, 'Permintaan tidak valid.'));
    });
    req.on('end', () => {
      if (failed) return;
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        const parsed = raw ? JSON.parse(raw) : {};
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error('body bukan objek');
        }
        resolve(parsed);
      } catch {
        reject(new HttpError(400, 'Permintaan tidak valid.'));
      }
    });
  });
}

function trustProxyOption(options = {}) {
  return options.trustProxy === undefined
    ? ['1', 'true', 'yes'].includes(String(process.env.LOGBOOK_TRUST_PROXY || '').toLowerCase())
    : Boolean(options.trustProxy);
}

/**
 * IP untuk rate limiting. X-Forwarded-For hanya dipercaya bila aplikasi
 * memang berada di belakang proxy yang dikonfigurasi (LOGBOOK_TRUST_PROXY=1).
 * Jika tidak, header tersebut dapat dipalsukan untuk menghindari limit.
 */
function clientIp(req, options = {}) {
  const remote = String((req && req.socket && req.socket.remoteAddress) || 'local');
  if (!trustProxyOption(options)) return remote;

  const forwarded = String((req && req.headers && req.headers['x-forwarded-for']) || '');
  const first = forwarded.split(',').map((value) => String(value).trim()).find(Boolean);
  return first || remote;
}

const rateBuckets = new Map();

/**
 * Rate limiter sederhana untuk server dev lokal. Untuk deployment multi-proses,
 * ganti dengan store bersama (Redis/gateway) — jangan mengandalkan memori proses.
 */
function checkRateLimit(key, options = {}) {
  const windowMs = options.windowMs || 60_000;
  const max = options.max || 10;
  const nowMs = options.nowMs === undefined ? Date.now() : options.nowMs;
  const bucket = rateBuckets.get(key);

  if (!bucket || nowMs >= bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: nowMs + windowMs });
    return true;
  }
  if (bucket.count >= max) return false;
  bucket.count += 1;
  return true;
}

function resetRateLimits() {
  rateBuckets.clear();
}

/** Flag Secure pada cookie hanya boleh dipercaya dari proxy yang dikonfigurasi. */
function isSecureRequest(req, options = {}) {
  if (trustProxyOption(options)) {
    const forwardedProto = String((req && req.headers && req.headers['x-forwarded-proto']) || '')
      .split(',')
      .map((value) => String(value).trim().toLowerCase())
      .find(Boolean);
    if (forwardedProto === 'https') return true;
  }
  return Boolean(req && req.socket && req.socket.encrypted);
}

function requireSession(req, options = {}) {
  const session = auth.getSessionFromRequest(req, options);
  if (!session) throw new HttpError(401, 'Sesi tidak valid. Silakan login kembali.');
  return session;
}

function requireRole(session, minRole) {
  if (Number(session.role) < minRole) throw new HttpError(403, 'Akses ditolak.');
  return session;
}

module.exports = {
  HttpError,
  checkRateLimit,
  clientIp,
  isSecureRequest,
  readJsonBody,
  requireRole,
  requireSession,
  resetRateLimits,
  sendJson,
};
