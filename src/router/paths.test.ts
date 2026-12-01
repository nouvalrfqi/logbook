import { describe, expect, it } from 'vitest';
import { pageToPath, pathToPageId } from './paths';

describe('pageToPath', () => {
  it('memetakan halaman utama ke path URL', () => {
    expect(pageToPath('dashboard')).toBe('/ringkasan');
    expect(pageToPath('profil')).toBe('/profil');
    expect(pageToPath('kekuatan-hati')).toBe('/logbook/kekuatan/hati');
    expect(pageToPath('rencana-kerja')).toBe('/logbook/rencana-kerja');
    expect(pageToPath('monitoring')).toBe('/manajemen');
    expect(pageToPath('rekap-laporan')).toBe('/manajemen/rekap');
    expect(pageToPath('admin-users')).toBe('/admin/pengguna');
    expect(pageToPath('org-management')).toBe('/admin/area-cabang');
  });

  it('memetakan seluruh kategori prospek', () => {
    expect(pageToPath('prospek-perorangan')).toBe('/logbook/prospek/perorangan');
    expect(pageToPath('prospek-pusat_bisnis')).toBe('/logbook/prospek/pusat_bisnis');
    expect(pageToPath('prospek-sekolah')).toBe('/logbook/prospek/sekolah');
  });
});

describe('pathToPageId', () => {
  it('mengenali path halaman dan mengabaikan trailing slash', () => {
    expect(pathToPageId('/ringkasan')).toBe('dashboard');
    expect(pathToPageId('/ringkasan/')).toBe('dashboard');
    expect(pathToPageId('/logbook/kekuatan/pikiran')).toBe('kekuatan-pikiran');
    expect(pathToPageId('/logbook/prospek/masjid')).toBe('prospek-masjid');
    expect(pathToPageId('/manajemen')).toBe('monitoring');
    expect(pathToPageId('/manajemen/rekap')).toBe('rekap-laporan');
    expect(pathToPageId('/admin/pengguna')).toBe('admin-users');
    expect(pathToPageId('/admin/area-cabang')).toBe('org-management');
  });

  it('kembali ke dashboard untuk path tidak dikenal', () => {
    expect(pathToPageId('/tidak-ada')).toBe('dashboard');
    expect(pathToPageId('/logbook/kekuatan/entah')).toBe('dashboard');
    expect(pathToPageId('/logbook/prospek/entah')).toBe('dashboard');
  });
});
