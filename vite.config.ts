import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function securityHeaders(dev: boolean): Record<string, string> {
  // Vite menyuntikkan preamble React Refresh sebagai inline <script> saat dev.
  // 'unsafe-inline' hanya diizinkan di dev; build/preview tetap strict.
  const scriptSrc = dev ? "script-src 'self' 'unsafe-inline'" : "script-src 'self'";
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy': [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      scriptSrc,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' ws: wss:",
    ].join('; '),
  };
}

export default defineConfig(({ command }) => {
  const dev = command === 'serve';
  return {
    plugins: [react()],
    server: {
      port: 5173,
      host: true,
      allowedHosts: ['logbook.kanto.my.id'],
      headers: securityHeaders(dev),
      proxy: {
        '/api': {
          target: process.env.LOGBOOK_API_URL || 'http://localhost:4000',
          changeOrigin: false,
        },
      },
    },
    preview: {
      headers: securityHeaders(false),
    },
  };
});
