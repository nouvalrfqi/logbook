const path = require('path');
const fs = require('fs');
const express = require('express');
const { errorHandler } = require('./middleware.cjs');

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: https:",
    "font-src 'self' data: https://fonts.gstatic.com",
    "connect-src 'self' ws: wss:",
  ].join('; '),
};

const app = express();
app.disable('x-powered-by');

app.use((req, res, next) => {
  Object.entries(SECURITY_HEADERS).forEach(([name, value]) => res.setHeader(name, value));
  next();
});
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', require('./routes/auth.cjs'));
app.use('/api/snapshot', require('./routes/snapshot.cjs'));
app.use('/api/me', require('./routes/me.cjs'));
app.use('/api/logbook', require('./routes/logbook.cjs'));
app.use('/api/monitoring', require('./routes/monitoring.cjs'));
app.use('/api/comments', require('./routes/comments.cjs'));
app.use('/api/branch-comments', require('./routes/branchComments.cjs'));
app.use('/api/admin', require('./routes/admin.cjs'));

app.use('/api', (req, res) => {
  res.status(404).json({ status: 'error', message: 'Endpoint tidak ditemukan.' });
});

const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.use(errorHandler);

const port = Number(process.env.PORT || 4000);
if (require.main === module) {
  app.listen(port, () => {
    console.log(`[logbook] API server berjalan di http://localhost:${port}`);
  });
}

module.exports = app;
