const http = require('./httpUtils.cjs');
const sessionGuard = require('./sessionGuard.cjs');

const KNOWN_ERRORS = {
  NIP_SUDAH_ADA: { status: 409, message: 'NIP sudah terdaftar.' },
  NIP_TIDAK_VALID: { status: 400, message: 'NIP tidak valid.' },
  ROLE_TIDAK_VALID: { status: 400, message: 'Role tidak valid.' },
  BRANCH_WAJIB: { status: 400, message: 'Cabang wajib dipilih untuk STAFF dan BM.' },
  AREA_WAJIB: { status: 400, message: 'Area wajib dipilih.' },
  CABANG_WAJIB: { status: 400, message: 'Cabang wajib diisi.' },
  NAMA_WAJIB: { status: 400, message: 'Nama wajib diisi.' },
  PASSWORD_HASH_TIDAK_VALID: { status: 400, message: 'Password tidak diterima.' },
  PASSWORD_TERLALU_PENDEK: { status: 400, message: 'Password minimal 6 karakter.' },
  USER_TIDAK_DITEMUKAN: { status: 404, message: 'Pengguna tidak ditemukan.' },
  AREA_TIDAK_DITEMUKAN: { status: 404, message: 'Area tidak ditemukan.' },
  CABANG_TIDAK_DITEMUKAN: { status: 404, message: 'Cabang tidak ditemukan.' },
  CATATAN_TIDAK_DITEMUKAN: { status: 404, message: 'Catatan tidak ditemukan.' },
  AREA_MASIH_PUNYA_CABANG: { status: 409, message: 'Area masih memiliki cabang.' },
  CABANG_MASIH_PUNYA_USER: { status: 409, message: 'Cabang masih memiliki pengguna.' },
  TIDAK_ADA_PERUBAHAN: { status: 400, message: 'Tidak ada perubahan.' },
  TIPE_PERIODE_TIDAK_VALID: { status: 400, message: 'Tipe periode tidak valid.' },
  SECTION_TIDAK_VALID: { status: 400, message: 'Section tidak valid.' },
  KATEGORI_TIDAK_VALID: { status: 400, message: 'Kategori tidak valid.' },
  SEL_TIDAK_VALID: { status: 400, message: 'Sel rencana kerja tidak valid.' },
  ISI_WAJIB: { status: 400, message: 'Isi wajib diisi.' },
  ISI_TERLALU_PANJANG: { status: 400, message: 'Isi maksimal 2000 karakter.' },
  PERIODE_WAJIB: { status: 400, message: 'Periode wajib diisi dengan tanggal valid.' },
  TANGGAL_WAJIB: { status: 400, message: 'Tanggal wajib diisi dengan tanggal valid.' },
  TAHUN_WAJIB: { status: 400, message: 'Tahun wajib diisi.' },
  TARGET_WAJIB: { status: 400, message: 'Target wajib diisi.' },
  PROGRAM_WAJIB: { status: 400, message: 'Program wajib diisi.' },
  AKTIVITAS_WAJIB: { status: 400, message: 'Aktivitas wajib diisi.' },
  MASTER_WAJIB: { status: 400, message: 'Poin kekuatan wajib dipilih.' },
};

function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

const attachSession = asyncHandler(async (req, res, next) => {
  req.session = await sessionGuard.requireActiveSession(req);
  next();
});

function requireRoles(...roles) {
  const allowed = roles.flat();
  return (req, res, next) => {
    if (!req.session || !allowed.includes(req.session.role)) {
      next(new http.HttpError(403, 'Akses ditolak.'));
      return;
    }
    next();
  };
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    next(err);
    return;
  }
  let status = 500;
  let message = 'Terjadi kesalahan pada server. Silakan coba lagi.';

  if (err instanceof http.HttpError) {
    status = err.statusCode;
    message = err.publicMessage;
  } else if (err && err.type === 'entity.too.large') {
    status = 413;
    message = 'Permintaan terlalu besar.';
  } else if (err instanceof SyntaxError && err.status === 400) {
    status = 400;
    message = 'Permintaan tidak valid.';
  } else if (err && KNOWN_ERRORS[err.message]) {
    status = KNOWN_ERRORS[err.message].status;
    message = KNOWN_ERRORS[err.message].message;
  } else if (err && err.code === '23505') {
    status = 409;
    message = 'Data sudah ada.';
  } else if (err && err.code === '23503') {
    status = 409;
    message = 'Data masih direferensikan oleh data lain.';
  } else if (err && err.code === '23514') {
    status = 400;
    message = 'Data tidak memenuhi aturan validasi.';
  } else {
    console.error('[logbook] kesalahan server:', err && err.stack ? err.stack : err);
  }

  res.status(status).json({ status: 'error', message });
}

module.exports = { asyncHandler, attachSession, requireRoles, errorHandler };
