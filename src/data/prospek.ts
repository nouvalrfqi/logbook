import { ProspekKategori } from '../types/logbook';

export const PROSPEK_META: Record<
  ProspekKategori,
  { label: string; namaCol: string; jumlahCol?: string; hasWilayah?: boolean; potensiCol?: string }
> = {
  perorangan: { label: 'Daftar Perorangan', namaCol: 'Nama Perorangan', potensiCol: 'Potensi Produk' },
  gedung: {
    label: 'Daftar Gedung',
    namaCol: 'Nama Gedung',
    jumlahCol: 'Jumlah Perusahaan',
    potensiCol: 'Potensi Produk',
  },
  instansi: {
    label: 'Daftar Instansi',
    namaCol: 'Nama Instansi Pemerintah',
    jumlahCol: 'Jumlah Pegawai',
    potensiCol: 'Potensi Produk',
  },
  koperasi: {
    label: 'Daftar Koperasi',
    namaCol: 'Nama Koperasi',
    jumlahCol: 'Jumlah Anggota',
    potensiCol: 'Potensi Produk',
  },
  masjid: {
    label: 'Daftar Masjid',
    namaCol: 'Nama Masjid',
    jumlahCol: 'Jumlah Jamaah',
    hasWilayah: true,
    potensiCol: 'Potensi Produk',
  },
  perumahan: {
    label: 'Daftar Perumahan',
    namaCol: 'Nama Perumahan',
    jumlahCol: 'Jumlah Rumah',
    potensiCol: 'Potensi Produk',
  },
  perusahaan: {
    label: 'Daftar Perusahaan',
    namaCol: 'Nama Perusahaan',
    jumlahCol: 'Jumlah Karyawan',
    potensiCol: 'Potensi Produk',
  },
  pusat_bisnis: {
    label: 'Daftar Pusat Bisnis',
    namaCol: 'Nama Pusat Bisnis',
    potensiCol: 'Potensi Bisnis',
  },
  sekolah: { label: 'Daftar Sekolah', namaCol: 'Nama Sekolah', jumlahCol: 'Jumlah Siswa' },
};
