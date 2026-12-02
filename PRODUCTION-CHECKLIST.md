# Production Checklist

Dokumen ini mencatat keputusan produk yang harus ditanyakan sebelum deploy production.

## Fitur yang dinonaktifkan sementara

### Catatan Section (komentar level section)

- Status: **UI dinonaktifkan** melalui `VITE_ENABLE_SECTION_COMMENTS=false`.
- Kode, API, dan data tetap ada. Komentar lama dengan `record_id IS NULL` **tidak dihapus**.
- Yang disembunyikan saat flag OFF:
  - Card “Catatan Atasan / RCEO untuk section ini” di halaman STAFF/BM.
  - Thread “Catatan Section” di halaman Rekap.
  - Hitungan komentar section pada metric “Komentar” di header Rekap.

**Sebelum production, tanyakan ke client:** apakah fitur Catatan Section akan diaktifkan?

- Jika **ya**:
  1. Set `VITE_ENABLE_SECTION_COMMENTS=true` pada environment build frontend.
  2. Build ulang frontend dan restart server/preview.
  3. Verifikasi:
     - Rekap menampilkan “Catatan Section” di setiap section.
     - Halaman pegawai menampilkan card “Catatan Atasan / RCEO untuk section ini”.
     - Komentar section lama (`record_id IS NULL`) muncul kembali.
- Jika **tidak**: biarkan `false`.

Catatan: env Vite dibaca saat build/start. Setelah mengubah `.env.local`, restart dev server.
