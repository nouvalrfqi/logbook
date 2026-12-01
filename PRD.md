# PRD — BSI Region 1 Employee Log Book

**Status:** Draft berdasarkan implementasi saat ini  
**Tanggal:** 27 November 2026 (diperbarui Desember 2026)  

> **Catatan pembaruan (Desember 2026):** Penyimpanan utama telah dimigrasikan dari
> Google Sheets/localStorage ke **PostgreSQL** (skema di `server/db/migrations/`).
> Role berubah menjadi **STAFF, BM, RCEO, ADMIN**; otorisasi ditegakkan oleh server
> Express (`server/index.cjs`). Hanya STAFF dan BM yang mengisi logbook; RCEO memantau
> seluruh cabang dan memberi komentar; ADMIN hanya mengelola akun/Area/Branch.
> Komentar supervisi tersimpan di tabel `supervisory_comments` dengan aturan satu komentar
> per reviewer per section/record, dan dapat diedit oleh penulisnya.
> Bagian-bagian di bawah yang menyebut Sheets/3 level/localStorage adalah riwayat desain lama.
> Navigasi kini berbasis URL dengan React Router (`/ringkasan`, `/logbook/...`, `/manajemen`,
> `/admin/...`), sehingga refresh, back/forward, dan deep link didukung.

**Produk:** Aplikasi web progresif (PWA) untuk logbook pegawai, rencana kerja, pipeline prospek, dan supervisi BSI Region 1.

## 1. Ringkasan

Aplikasi mendigitalisasi buku Log Book Employee BSI Region 1 (49 halaman) menjadi satu aplikasi web. Pegawai mencatat pengembangan diri, target, aktivitas dan realisasinya, rencana kerja tahunan, serta prospek nasabah/lembaga. Supervisor memantau pegawai di cabangnya dan mencatat konseling/komitmen. Admin regional mengelola akun dan melihat data lintas cabang. Data disimpan di browser dan dapat ditarik/dikirim ke Google Sheets.

Dokumen ini menjelaskan produk sebagaimana tampak dari kode yang tersedia. Fitur yang ada di skema SQL tetapi belum terlihat terhubung ke UI atau sinkronisasi ditandai sebagai kesenjangan implementasi.

## 2. Masalah dan peluang

Pencatatan di buku fisik atau lembar terpisah menyulitkan pegawai menjaga kesinambungan target dan tindak lanjut, serta menyulitkan pimpinan merangkum progres cabang. Aplikasi menyediakan pencatatan terstruktur, ringkasan pribadi, data prospek yang dapat dicari/diekspor, dan tampilan supervisi berbasis peran.

## 3. Tujuan produk

- Memusatkan pencatatan logbook individu dalam alur digital yang mudah diakses di desktop maupun ponsel.
- Membantu pegawai meninjau target terhadap realisasi dan menjaga daftar aktivitas/prospek tetap terbarui.
- Memberi supervisor visibilitas progres pegawai pada KC/KCP yang sama serta ruang untuk konseling dan komitmen.
- Memberi admin regional kemampuan mengelola akun dan memantau seluruh cabang.
- Menyediakan pertukaran data dengan Google Sheets untuk kebutuhan penyimpanan dan operasional yang sudah berjalan.

## 4. Pengguna dan hak akses

| Peran | Kebutuhan | Hak akses yang dituju aplikasi |
|---|---|---|
| Pegawai (Level 1) | Mengelola logbook dan pipeline milik sendiri | Dashboard, profil, pengembangan diri, rencana/aktivitas, 9 kategori prospek, koneksi Sheets |
| Supervisor / KC-KCP (Level 2) | Melihat progres tim dan menindaklanjuti melalui konseling | Semua menu Level 1, monitoring pegawai di KC/KCP yang sama, catatan konseling/komitmen |
| Admin Regional (Level 3) | Mengelola pengguna dan melihat progres lintas cabang | Semua menu, monitoring semua cabang, kelola akun/peran/status, ekspor/reset data |

## 5. Ruang lingkup fitur

### 5.1 Akses dan profil

- Masuk dengan NIP dan kata sandi; akun nonaktif ditolak.
- Menampilkan identitas, jabatan, cabang, semboyan cabang, dan peran pada dashboard.
- Sesi pengguna diingat di browser sampai logout.
- Menu dibatasi menurut tingkat peran.

### 5.2 Dashboard

- Menampilkan sapaan dan ringkasan hitungan realisasi kekuatan, aktivitas dominan, target personal, program kerja, dan prospek milik pengguna.
- Menyediakan pintasan untuk membuat catatan Plan & Riil hari ini serta membuka kategori prospek.
- Menampilkan ringkasan hitungan per 9 kategori prospek dan penjelasan matriks hak akses.

### 5.3 Pengembangan diri dan aktivitas

- **Kekuatan Hati, Pikiran, Fisik:** melihat butir master per kategori dan mengisi periode, target, serta realisasi.
- **My Hope:** menyimpan judul dan isi harapan/inspirasi.
- **Dominan Activity:** mencatat aktivitas, periode, dan realisasi.
- **Target Personal:** mencatat target untuk periode 1 bulan sampai 1 tahun dan review/evaluasi.
- **Plan & Riil/Konseling:** mencatat plan, realisasi, konseling, dan komitmen dengan tipe periode hari, minggu, atau bulan.
- Data pada halaman-halaman tersebut difilter untuk pengguna yang sedang masuk; pengguna dapat menambah dan menghapus catatan sesuai UI.

### 5.4 Rencana kerja tahunan

- Membuat program kerja per tahun dengan nomor urut dan keterangan.
- Mengisi matriks mingguan 12 bulan × 4 minggu untuk penanda Plan (P) dan Realisasi (R).
- Menampilkan dan menghapus program milik pengguna.

### 5.5 Pipeline prospek

Mendukung sembilan daftar: perorangan, gedung, instansi, koperasi, masjid, perumahan, perusahaan, pusat bisnis, dan sekolah. Data umum mencakup nama, alamat/kota, kontak, potensi produk/bisnis, marketing PIC, tanggal dan keterangan kunjungan, monitoring rutin, serta keterangan umum. Tergantung kategori, data juga mencakup jumlah perusahaan/pegawai/anggota/jamaah/rumah/karyawan/siswa dan wilayah.

- Pegawai melihat/mengelola prospek milik sendiri.
- Supervisor dapat melihat prospek dari pegawai dalam KC/KCP yang sama.
- Admin regional dapat melihat data seluruh pegawai.
- Daftar prospek menyediakan pencarian, tambah/hapus entri, dan ekspor CSV.

### 5.6 Supervisi dan administrasi

- Supervisor melihat daftar pegawai KC/KCP-nya; admin melihat semua cabang.
- Ringkasan monitoring menampilkan jumlah realisasi kekuatan, aktivitas dominan, dan prospek per pegawai.
- Supervisor dapat menambahkan konseling/komitmen untuk tindak lanjut pegawai.
- Admin dapat membuat akun dengan NIP, nama, jabatan, unit, kata sandi, dan level; mengubah peran dan mengaktifkan/menonaktifkan akun.
- Admin dapat mengekspor database JSON dan menjalankan reset data demo.

### 5.7 Rekap Hasil Laporan dan tanggapan

Rencana fitur baru untuk membantu Level 2 dan Level 3 meninjau laporan Level 1 secara terpusat.

- Tambahkan menu **Rekap Hasil Laporan** untuk Level 2 dan Level 3.
- Tampilkan daftar pegawai Level 1 yang berada dalam cakupan akses pengguna: Level 2 hanya pegawai yang berada di bawah hirarki nama cabangnya, Level 3 pegawai dari seluruh cabang.
- Pengguna memilih nama pegawai untuk membuka rekap laporan pegawai tersebut.
- Rekap menampilkan input dan realisasi Kekuatan Hati, Kekuatan Pikiran, dan Kekuatan Fisik, dikelompokkan berdasarkan kategori serta periode.
- Level 2 dan Level 3 dapat menambahkan tanggapan pada setiap butir/input kekuatan yang dicatat pegawai Level 1. Tanggapan terkait dengan catatan kekuatan tertentu, bukan sekadar komentar umum pada halaman.
- Tampilkan isi tanggapan, nama pemberi tanggapan, peran, dan waktu pemberian di dekat catatan yang ditanggapi.
- Level 1 dapat melihat tanggapan pada catatan kekuatannya sendiri. Level 1 tidak dapat membuat atau mengubah tanggapan supervisor/admin.
- Jika ada beberapa tanggapan pada catatan yang sama, tampilkan sebagai riwayat berurutan menurut waktu.

**Kriteria penerimaan fitur baru:**

1. Level 2 hanya dapat menemukan dan membuka laporan pegawai Level 1 yang berada dalam hirarki nama cabangnya; Level 2 tidak dapat menanggapi pegawai di luar hirarki tersebut.
2. Level 3 dapat memilih dan menanggapi laporan pegawai Level 1 dari seluruh cabang.
3. Memilih nama pegawai menampilkan seluruh catatan Kekuatan Hati, Pikiran, dan Fisik milik pegawai itu beserta periode, target, realisasi, dan tanggapan yang sudah ada.
4. Level 2/3 dapat mengirim tanggapan pada setiap catatan kekuatan; tanggapan tersimpan dan tetap terkait ke pegawai serta catatan yang benar setelah aplikasi dimuat kembali.
5. Level 1 dapat melihat tanggapan di semua kategori kekuatan miliknya sendiri.
6. Pengguna tanpa hak supervisi tidak dapat membuka menu rekap supervisi atau mengirim tanggapan.

**Entitas data yang diperlukan:** tanggapan berisi ID, ID catatan realisasi kekuatan, ID pegawai pemberi tanggapan, isi, dan waktu dibuat. Relasi catatan kekuatan memastikan tanggapan dapat ditampilkan pada input yang sesuai. Perlu diputuskan apakah tanggapan dapat diedit/dihapus, dan apakah pegawai menerima notifikasi saat tanggapan baru diberikan.

### 5.8 Integrasi Google Sheets

- Menguji koneksi, menarik data, mengirim data secara manual, atau mengaktifkan sinkronisasi otomatis.
- Menampilkan status sinkronisasi, waktu sinkronisasi terakhir, dan pesan kesalahan.
- Koneksi default melalui endpoint server; tersedia pula opsi URL Web App khusus.
- Kredensial service account dibaca oleh server dari konfigurasi lingkungan, bukan ditanam di kode.

## 6. Alur utama

1. Pengguna membuka aplikasi dan masuk menggunakan NIP serta kata sandi.
2. Dashboard menunjukkan ringkasan data pengguna dan akses cepat ke pencatatan harian.
3. Pengguna membuka modul, membuat atau menghapus catatan; perubahan disimpan di browser dan, jika sinkronisasi aktif, didorong ke Google Sheets.
4. Supervisor membuka monitoring untuk meninjau progres tim dan mengisi konseling/komitmen.
5. Admin mengelola akun/peran/status serta memantau data lintas cabang.

## 7. Kebutuhan fungsional dan kriteria penerimaan

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| FR-01 | Autentikasi pengguna | NIP dan kata sandi valid untuk akun aktif membuka aplikasi; NIP tidak dikenal, kata sandi salah, dan akun nonaktif menampilkan alasan kegagalan. |
| FR-02 | Otorisasi berbasis peran | Menu supervisi tersedia mulai Level 2; menu administrasi hanya Level 3; data monitoring dibatasi ke cabang supervisor atau seluruh cabang admin. |
| FR-03 | Ringkasan pribadi | Dashboard menghitung dan menampilkan jumlah data pengguna yang masuk untuk setiap modul ringkasan. |
| FR-04 | Pencatatan pengembangan diri | Pengguna dapat mencatat data modul hati/pikiran/fisik, harapan, aktivitas dominan, target personal, dan plan/riil dengan periode serta atribut yang sesuai. |
| FR-05 | Rencana kerja | Pengguna dapat membuat program per tahun, mengubah penanda P/R tiap minggu, dan melihat atau menghapus program miliknya. |
| FR-06 | Pipeline prospek | Pengguna dapat menambah/mengelola entri sembilan kategori, mencari entri, dan mengunduh daftar dalam CSV. |
| FR-07 | Monitoring dan konseling | Level 2 melihat ringkasan hanya anggota KC/KCP-nya; Level 3 melihat seluruh pegawai; catatan tindak lanjut dapat dikaitkan dengan pegawai. |
| FR-08 | Manajemen pengguna | Level 3 dapat membuat akun, mengubah level, mengubah status aktif, dan mengekspor data JSON. |
| FR-09 | Sinkronisasi Sheets | Pengguna dapat memeriksa koneksi, menarik/mendorong data, melihat status/error, dan menonaktifkan/ mengaktifkan autosinkronisasi. |
| FR-10 | Preferensi tampilan | Pengguna dapat memilih tema terang/gelap/kontras tinggi dan aksen BSI/Gravity; layout tetap dapat digunakan pada layar kecil. |
| FR-11 | Rekap laporan pegawai | Level 2 dapat memilih pegawai Level 1 dalam hirarki nama cabangnya dan Level 3 dapat memilih pegawai Level 1 dari seluruh cabang; pilihan pegawai membuka rekap tiga kategori kekuatan berikut periode, target, realisasi, serta tanggapan. |
| FR-12 | Tanggapan pada input kekuatan | Level 2 dapat memberi tanggapan pada setiap catatan Kekuatan Hati, Pikiran, atau Fisik milik Level 1 hanya dalam hirarki nama cabangnya; Level 3 dapat menanggapi catatan Level 1 dari seluruh cabang. Catatan menampilkan riwayat tanggapan beserta pemberi dan waktunya, dan pegawai pemilik dapat membacanya. |

Kriteria pada tabel menyatakan perilaku produk yang diharapkan/terlihat dari implementasi; validasi menyeluruh terhadap seluruh variasi data belum dilakukan untuk penyusunan PRD ini.

## 8. Data utama

Entitas konseptual yang digunakan: pegawai/akun, master kekuatan, realisasi kekuatan, My Hope, aktivitas dominan, target personal, log plan/riil, program kerja tahunan beserta matriks mingguan, dan item prospek per kategori. Skema SQL mendefinisikan 18 tabel relasional, termasuk tabel khusus untuk masing-masing kategori prospek.

Fitur Rekap Hasil Laporan memerlukan entitas tambahan **tanggapan kekuatan** yang berelasi ke satu catatan `kekuatan_realisasi` dan ke akun pemberi tanggapan. Tanggapan harus mencatat isi dan waktu dibuat; catatan pemilik sudah diketahui melalui relasi realisasi kekuatan ke pegawai.

## 9. Kebutuhan nonfungsional

- **Platform:** aplikasi web React/Vite, dapat dipasang sebagai PWA; menu responsif desktop dan ponsel.
- **Bahasa:** antarmuka utama berbahasa Indonesia.
- **Persistensi saat ini:** database aplikasi disimpan di `localStorage` browser; Google Sheets menjadi target pull/push melalui server.
- **Keamanan saat ini:** kata sandi di-hash SHA-256 sebelum dikirim/disimpan pada alur Sheets dan migrasi lokal menghapus field plaintext lama. Autentikasi dan otorisasi masih dilakukan di klien.
- **Konfigurasi integrasi:** spreadsheet dan service account dikonfigurasi melalui environment/server; service account memerlukan akses editor ke spreadsheet.
- **Kegagalan integrasi:** aplikasi menyatakan status error dan menyimpan data lokal; koneksi awal mencoba menguji dan menarik data dari Sheets.

## 10. Kesenjangan dan batasan yang diketahui dari kode

- UI mengandalkan `localStorage` sebagai database aplikasi, sehingga data tidak otomatis berbagi antar-browser/perangkat tanpa sinkronisasi yang benar.
- Hash SHA-256 dan session user ID di browser bukan autentikasi server-side; RBAC UI juga belum menjadi batas keamanan sisi server.
- Ada quick login untuk akun aktif pada layar masuk; perlu dipastikan bahwa ini hanya untuk demo atau dihapus dari penggunaan produksi.
- Sinkronisasi Sheets mengirim tabel yang memiliki data, sementara tabel kosong tidak dikirim untuk membersihkan rentang lama. Perubahan tertentu dapat meninggalkan baris lama di spreadsheet.
- Model rencana kerja mingguan pada UI memakai `grid`, namun jalur pembacaan/penulisan Sheets yang terlihat hanya memproses header `rencana_kerja_tahunan`; tabel mingguan pada SQL belum tampak disinkronkan.
- Skema relasional SQL merupakan dokumentasi/model data, bukan backend PostgreSQL yang digunakan langsung oleh UI saat ini.
- Menu integrasi Sheets tersedia untuk semua peran meski kredensial/konfigurasi koneksi merupakan aspek operasional.
- Rekap lintas pegawai dan tanggapan Level 2/3 adalah rencana fitur baru, belum tersedia pada UI atau model data saat ini. Implementasinya perlu memeriksa otorisasi selain menyembunyikan menu di klien. Hirarki nama cabang Level 2 harus direpresentasikan dan divalidasi sebagai aturan akses.

## 11. Di luar cakupan versi yang teramati

- Backend aplikasi berbasis PostgreSQL yang digunakan langsung oleh UI.
- Autentikasi server-side, reset kata sandi mandiri, MFA, dan audit log.
- Notifikasi/pengingat otomatis, approval workflow, serta pelaporan analitik lanjutan.
- Sinkronisasi offline multi-perangkat dengan resolusi konflik yang terjamin.

## 12. Metrik keberhasilan yang disarankan

Target numerik ditetapkan setelah baseline operasional tersedia.

- Persentase pegawai aktif yang mengisi minimal satu catatan logbook per periode pelaporan.
- Kelengkapan pengisian target dan realisasi pada catatan yang dibuat.
- Proporsi tindak lanjut supervisor yang memiliki konseling/komitmen tercatat.
- Tingkat keberhasilan dan keterkinian sinkronisasi data Sheets.
- Penurunan waktu yang dibutuhkan supervisor untuk meninjau progres cabang.

## 13. Asumsi dan pertanyaan terbuka

- Apakah Google Sheets tetap menjadi penyimpanan utama untuk operasional, atau hanya mekanisme migrasi sementara menuju backend?
- Apakah quick login hanya untuk demo dan akun produksi harus menggunakan autentikasi server-side?
- Apakah pegawai boleh melihat catatan pribadi milik pegawai lain di cabang, atau pembatasan cabang hanya berlaku untuk daftar prospek/monitoring?
- Apakah tanggapan supervisor/admin boleh diedit atau dihapus setelah dikirim, atau harus menjadi jejak audit permanen?
- Apakah Level 2 dan Level 3 sama-sama boleh menanggapi catatan yang sama; bagaimana urutan dan penandaan tanggapan yang perlu ditindaklanjuti?
- Apakah Level 1 perlu pemberitahuan saat tanggapan baru diberikan?
- Bagaimana kebijakan retensi dan klasifikasi data kontak prospek?
- Apakah sinkronisasi harus mendukung penulisan lintas pengguna secara serentak serta resolusi konflik?
- Apa target SLA ketersediaan, ukuran pengguna/data, dan periode pelaporan resmi?

## 14. Referensi implementasi

PRD disusun dari `README.md`, `src/App.tsx`, `src/components/Sidebar.tsx`, konteks autentikasi/database, halaman modul, layanan dan server Google Sheets, tipe data TypeScript, serta `schema.sql`.
