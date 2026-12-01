const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const HASH_PATTERN = /^[a-f0-9]{64}$/i;

/**
 * Format verifier baru: scrypt$<versi>$<salt hex>$<derived key hex>.
 * scrypt tersedia bawaan Node, jadi tidak perlu dependency tambahan.
 */
const KDF_VERSION = '1';
const KDF_PREFIX = `scrypt$${KDF_VERSION}$`;
const KDF_PATTERN = /^scrypt\$1\$([a-f0-9]{32})\$([a-f0-9]{64})$/i;
const KDF_KEY_LENGTH = 32;
const KDF_SALT_BYTES = 16;
const KDF_OPTIONS = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

/**
 * Hash yang diketahui berasal dari password default lama. Nilai ini hanya
 * dipakai untuk DENY-LIST — bukan sebagai password cadangan.
 */
const LEGACY_DEFAULT_HASH = 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3';

let envLoaded = false;
let warnedLocalCredential = false;
let warnedSessionSecret = false;
let ephemeralSessionSecret = null;

/**
 * Muat .env / .env.local tanpa dependency tambahan.
 * Nilai yang sudah ada di process.env tidak ditimpa.
 */
function loadEnvFiles() {
  if (envLoaded) return;
  envLoaded = true;

  for (const fileName of ['.env', '.env.local']) {
    const filePath = path.join(PROJECT_ROOT, fileName);
    if (!fs.existsSync(filePath)) continue;

    const content = fs.readFileSync(filePath, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;

      const separator = line.indexOf('=');
      if (separator === -1) continue;

      const key = line.slice(0, separator).trim();
      if (!key || process.env[key] !== undefined) continue;

      let value = line.slice(separator + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      process.env[key] = value;
    }
  }
}

function getSpreadsheetId() {
  loadEnvFiles();
  const spreadsheetId = String(process.env.GOOGLE_SPREADSHEET_ID || '').trim();

  if (!spreadsheetId) {
    throw new Error(
      'GOOGLE_SPREADSHEET_ID belum diset. Tambahkan variabel tersebut di .env / .env.local ' +
        'atau environment server (lihat .env.example).'
    );
  }
  return spreadsheetId;
}

function parseServiceAccountJson(rawValue, source) {
  let jsonText = String(rawValue).trim();

  if (!jsonText.startsWith('{')) {
    try {
      jsonText = Buffer.from(jsonText, 'base64').toString('utf8');
    } catch {
      // biarkan, akan gagal di JSON.parse dengan pesan di bawah
    }
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error(`Kredensial service account dari ${source} bukan JSON yang valid.`);
  }

  if (!parsed.client_email || !parsed.private_key) {
    throw new Error(
      `Kredensial service account dari ${source} tidak lengkap (butuh client_email dan private_key).`
    );
  }
  if (!parsed.token_uri) {
    parsed.token_uri = 'https://oauth2.googleapis.com/token';
  }
  return parsed;
}

function getServiceAccount() {
  loadEnvFiles();

  const inlineJson = String(process.env.GOOGLE_SERVICE_ACCOUNT_JSON || '').trim();
  if (inlineJson) {
    return parseServiceAccountJson(inlineJson, 'GOOGLE_SERVICE_ACCOUNT_JSON');
  }

  const configuredPath = String(process.env.GOOGLE_SERVICE_ACCOUNT_PATH || '').trim();
  const candidates = configuredPath
    ? [path.isAbsolute(configuredPath) ? configuredPath : path.resolve(PROJECT_ROOT, configuredPath)]
    : [path.join(PROJECT_ROOT, 'service-account.json')];

  for (const candidate of candidates) {
    if (!fs.existsSync(candidate)) continue;

    if (!configuredPath && !warnedLocalCredential) {
      warnedLocalCredential = true;
      console.warn(
        '[logbook] PERINGATAN: memakai service-account.json lokal di folder proyek. ' +
          'Untuk produksi gunakan GOOGLE_SERVICE_ACCOUNT_JSON atau GOOGLE_SERVICE_ACCOUNT_PATH ' +
          'yang menunjuk ke lokasi di luar folder proyek.'
      );
    }
    return parseServiceAccountJson(fs.readFileSync(candidate, 'utf8'), candidate);
  }

  throw new Error(
    'Kredensial Google Service Account tidak ditemukan. Set GOOGLE_SERVICE_ACCOUNT_JSON ' +
      '(isi JSON/base64) atau GOOGLE_SERVICE_ACCOUNT_PATH (path file JSON). Lihat .env.example.'
  );
}

/** SHA-256 sekali putar hanya dipakai untuk membaca data legacy. */
function legacySha256(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest('hex');
}

function deriveKdfKey(value, saltHex) {
  return crypto
    .scryptSync(String(value), Buffer.from(saltHex, 'hex'), KDF_KEY_LENGTH, KDF_OPTIONS)
    .toString('hex');
}

/**
 * Verifier baru untuk password baru. Salt acak membuat dua password identik
 * menghasilkan dua verifier berbeda, dan scrypt membuat serangan offline jauh
 * lebih mahal daripada SHA-256 sekali putar.
 */
function hashPassword(value) {
  const salt = crypto.randomBytes(KDF_SALT_BYTES).toString('hex');
  return `${KDF_PREFIX}${salt}$${deriveKdfKey(value, salt)}`;
}

/**
 * Normalisasi nilai password dari sheet. Verifier scrypt dan hash legacy
 * dipertahankan apa adanya; plaintext legacy diubah ke SHA-256 yang
 * deterministik agar tetap bisa diverifikasi dan di-upgrade saat login.
 * Nilai kosong tetap kosong — tidak pernah diisi dengan password default.
 */
function normalizePasswordHash(rawValue) {
  const value = rawValue === undefined || rawValue === null ? '' : String(rawValue).trim();
  if (!value) return '';
  if (value.startsWith(KDF_PREFIX)) {
    return KDF_PATTERN.test(value) ? value.toLowerCase() : '';
  }
  return HASH_PATTERN.test(value) ? value.toLowerCase() : legacySha256(value);
}

/**
 * Verifikasi password terhadap verifier tersimpan. Hash legacy diterima
 * sementara dan ditandai needsUpgrade agar ditulis ulang sebagai scrypt
 * setelah login berhasil.
 */
function verifyPassword(value, stored) {
  const invalid = { ok: false, needsUpgrade: false };
  if (typeof stored !== 'string' || !stored) return invalid;

  const kdfMatch = KDF_PATTERN.exec(stored);
  if (kdfMatch) {
    const expected = Buffer.from(kdfMatch[2], 'hex');
    const actual = Buffer.from(deriveKdfKey(value, kdfMatch[1]), 'hex');
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
      return invalid;
    }
    return { ok: true, needsUpgrade: false };
  }

  if (!HASH_PATTERN.test(stored)) return invalid;
  const expectedLegacy = stored.toLowerCase();
  if (expectedLegacy === LEGACY_DEFAULT_HASH) return invalid;

  const actualLegacy = Buffer.from(legacySha256(value), 'hex');
  const expectedBytes = Buffer.from(expectedLegacy, 'hex');
  if (actualLegacy.length !== expectedBytes.length || !crypto.timingSafeEqual(actualLegacy, expectedBytes)) {
    return invalid;
  }
  return { ok: true, needsUpgrade: true };
}

/** Verifier hanya boleh dipakai untuk login jika bukan hash default/rusak. */
function isUsablePasswordHash(value) {
  if (typeof value !== 'string') return false;
  if (value.startsWith(KDF_PREFIX)) return KDF_PATTERN.test(value);
  return HASH_PATTERN.test(value) && value.toLowerCase() !== LEGACY_DEFAULT_HASH;
}

/**
 * Rahasia untuk menandatangani session token. Env lebih diutamakan.
 * Tanpa env, kunci dibuat sekali per proses dan session tidak bertahan
 * setelah server direstart (dev only).
 */
function getSessionSecret() {
  loadEnvFiles();
  const configured = String(
    process.env.LOGBOOK_SESSION_SECRET || process.env.SESSION_SECRET || ''
  ).trim();
  if (configured) {
    if (configured.length < 32) {
      throw new Error('LOGBOOK_SESSION_SECRET harus minimal 32 karakter.');
    }
    return configured;
  }

  if (String(process.env.NODE_ENV || '').toLowerCase() === 'production') {
    throw new Error('LOGBOOK_SESSION_SECRET wajib diset di production.');
  }

  if (!ephemeralSessionSecret) {
    ephemeralSessionSecret = crypto.randomBytes(32).toString('hex');
    if (!warnedSessionSecret) {
      warnedSessionSecret = true;
      console.warn(
        '[logbook] PERINGATAN: LOGBOOK_SESSION_SECRET belum diset. ' +
          'Session memakai kunci sementara dan akan hilang saat server direstart.'
      );
    }
  }
  return ephemeralSessionSecret;
}

/**
 * NIP admin yang boleh memakai `/api/auth/setup`. Nilai ini hanya ada di
 * environment server; tanpa nilai, endpoint setup ditutup.
 */
function getSetupNip() {
  loadEnvFiles();
  return String(process.env.LOGBOOK_SETUP_NIP || '').trim();
}

function isSetupNip(value) {
  const configured = getSetupNip();
  if (!configured) return false;
  return String(value || '').trim().toLowerCase() === configured.toLowerCase();
}

/** Setup hanya aktif jika NIP dan token bootstrap keduanya diset di server. */
function getSetupToken() {
  loadEnvFiles();
  return String(process.env.LOGBOOK_SETUP_TOKEN || '').trim();
}

function isSetupConfigured() {
  return Boolean(getSetupNip() && getSetupToken().length >= 16);
}

function verifySetupToken(value) {
  const expected = getSetupToken();
  if (!isSetupConfigured()) return false;

  const suppliedDigest = crypto.createHash('sha256').update(String(value || ''), 'utf8').digest();
  const expectedDigest = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(suppliedDigest, expectedDigest);
}

module.exports = {
  HASH_PATTERN,
  KDF_PREFIX,
  LEGACY_DEFAULT_HASH,
  getServiceAccount,
  getSessionSecret,
  getSetupNip,
  getSetupToken,
  getSpreadsheetId,
  hashPassword,
  isSetupConfigured,
  isSetupNip,
  isUsablePasswordHash,
  loadEnvFiles,
  normalizePasswordHash,
  verifyPassword,
  verifySetupToken,
};
