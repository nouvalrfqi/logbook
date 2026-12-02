import React, { useState } from 'react';
import { Plus, Trash2, Download, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useToast } from '../context/ToastContext';
import { SupervisorSectionNotes } from '../components/comments/SupervisorSectionNotes';
import { CommentCountButton } from '../components/comments/CommentCountButton';
import { CommentThread } from '../components/CommentThread';
import { commentsFor, commentsForEmployee } from '../utils/supervisorComments';
import { logbookService } from '../services/logbookService';
import { PROSPEK_META } from '../data/prospek';
import { ProspekKategori } from '../types/logbook';

export const ProspekPage: React.FC<{ kategori: ProspekKategori }> = ({ kategori }) => {
  const { currentUser, can } = useAuth();
  const toast = useToast();
  const { db, refresh } = useDatabase();
  const meta = PROSPEK_META[kategori];

  const [query, setQuery] = useState('');
  const [nama, setNama] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [alamat, setAlamat] = useState('');
  const [wilayah, setWilayah] = useState('');
  const [kota, setKota] = useState('');
  const [kontakPerson, setKontakPerson] = useState('');
  const [noHp, setNoHp] = useState('');
  const [noFax, setNoFax] = useState('');
  const [email, setEmail] = useState('');
  const [potensi, setPotensi] = useState('');
  const [tanggalKunjungan, setTanggalKunjungan] = useState(new Date().toISOString().slice(0, 10));
  const [ketKunjungan, setKetKunjungan] = useState('');
  const [monitoring, setMonitoring] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openCommentId, setOpenCommentId] = useState<number | null>(null);

  if (!currentUser) return null;
  const canWrite = can('logbook.write');
  const myComments = commentsForEmployee(db.comments, currentUser.id);
  const colCount = 7 + (meta.jumlahCol ? 1 : 0) + (meta.potensiCol ? 1 : 0) + (canWrite ? 1 : 0);

  const rows = db.prospekItems
    .filter((p) => p.kategori === kategori)
    .filter((p) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        p.nama.toLowerCase().includes(q) ||
        p.kota.toLowerCase().includes(q) ||
        (p.potensi || '').toLowerCase().includes(q)
      );
    });

  const resetForm = () => {
    setNama('');
    setJumlah('');
    setAlamat('');
    setWilayah('');
    setKota('');
    setKontakPerson('');
    setNoHp('');
    setNoFax('');
    setEmail('');
    setPotensi('');
    setKetKunjungan('');
    setMonitoring('');
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await logbookService.createProspek({
        kategori,
        nama,
        jumlah: meta.jumlahCol && jumlah ? Number(jumlah) : null,
        alamat,
        wilayah: meta.hasWilayah ? wilayah : null,
        kota,
        kontak_person: kategori !== 'perorangan' ? kontakPerson : null,
        no_hp_kantor: noHp,
        no_fax: kategori !== 'perorangan' ? noFax : null,
        alamat_email: email,
        potensi: meta.potensiCol ? potensi : null,
        tanggal_kunjungan: tanggalKunjungan,
        keterangan_kunjungan: ketKunjungan,
        monitoring_rutin: monitoring,
        keterangan_umum: '',
      });
      resetForm();
      await refresh();
      toast.success('Data prospek tersimpan.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menyimpan.';
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await logbookService.deleteProspek(id);
      await refresh();
      toast.success('Data prospek dihapus.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus.';
      setError(message);
      toast.error(message);
    }
  };

  const handleExportCsv = () => {
    const headers = ['No', meta.namaCol, ...(meta.jumlahCol ? [meta.jumlahCol] : []), 'Alamat', ...(meta.hasWilayah ? ['Wilayah'] : []), 'Kota', 'Kontak/HP', 'Email', ...(meta.potensiCol ? [meta.potensiCol] : []), 'Marketing', 'Tanggal Kunjungan', 'Keterangan', 'Monitoring Rutin'];
    const lines = [
      headers.join(','),
      ...rows.map((r, i) =>
        [
          i + 1,
          r.nama,
          ...(meta.jumlahCol ? [r.jumlah ?? ''] : []),
          r.alamat,
          ...(meta.hasWilayah ? [r.wilayah ?? ''] : []),
          r.kota,
          `${r.kontak_person ? r.kontak_person + ' / ' : ''}${r.no_hp_kantor}`,
          r.alamat_email,
          ...(meta.potensiCol ? [r.potensi ?? ''] : []),
          r.marketing_pic,
          r.tanggal_kunjungan,
          r.keterangan_kunjungan,
          r.monitoring_rutin,
        ]
          .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daftar_${kategori}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>{meta.label}</h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Tabel database <code>prospek_items</code> (kategori: {kategori}).
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--g-color-text-hint)' }} />
            <input className="g-input" style={{ paddingLeft: 30, width: 200, height: 34 }} placeholder="Cari nama / kota..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <button type="button" onClick={handleExportCsv} className="g-btn g-btn-outlined">
            <Download size={14} /> Ekspor CSV
          </button>
        </div>
      </div>

      <SupervisorSectionNotes employeeId={currentUser.id} section="PROSPEK" comments={myComments} />

      {canWrite && (
        <form onSubmit={handleAdd} className="g-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Tambah Data {meta.label}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}>
            <input className="g-input" placeholder={meta.namaCol} value={nama} onChange={(e) => setNama(e.target.value)} required />
            {meta.jumlahCol && (
              <input type="number" className="g-input" placeholder={meta.jumlahCol} value={jumlah} onChange={(e) => setJumlah(e.target.value)} />
            )}
            <input className="g-input" placeholder="Alamat" value={alamat} onChange={(e) => setAlamat(e.target.value)} />
            {meta.hasWilayah && <input className="g-input" placeholder="Wilayah" value={wilayah} onChange={(e) => setWilayah(e.target.value)} />}
            <input className="g-input" placeholder="Kota" value={kota} onChange={(e) => setKota(e.target.value)} required />
            {kategori !== 'perorangan' && (
              <input className="g-input" placeholder="Kontak Person" value={kontakPerson} onChange={(e) => setKontakPerson(e.target.value)} />
            )}
            <input className="g-input" placeholder="No HP / Kantor" value={noHp} onChange={(e) => setNoHp(e.target.value)} />
            {kategori !== 'perorangan' && (
              <input className="g-input" placeholder="No. Fax" value={noFax} onChange={(e) => setNoFax(e.target.value)} />
            )}
            <input type="email" className="g-input" placeholder="Alamat Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {meta.potensiCol && (
              <input className="g-input" placeholder={meta.potensiCol} value={potensi} onChange={(e) => setPotensi(e.target.value)} />
            )}
            <input type="date" className="g-input" value={tanggalKunjungan} onChange={(e) => setTanggalKunjungan(e.target.value)} />
            <input className="g-input" placeholder="Keterangan Kunjungan" value={ketKunjungan} onChange={(e) => setKetKunjungan(e.target.value)} />
            <input className="g-input" placeholder="Monitoring Rutin" value={monitoring} onChange={(e) => setMonitoring(e.target.value)} />
          </div>
          {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}
          <div>
            <button type="submit" className="g-btn g-btn-primary" disabled={busy}>
              <Plus size={15} /> {busy ? 'Menyimpan…' : `Simpan ke ${meta.label}`}
            </button>
          </div>
        </form>
      )}

      <div className="g-card" style={{ padding: 16 }}>
        <div className="g-table-wrap">
          <table className="g-table">
            <thead>
              <tr>
                <th>No</th>
                <th>{meta.namaCol}</th>
                {meta.jumlahCol && <th>{meta.jumlahCol}</th>}
                <th>Alamat / Kota</th>
                <th>Kontak &amp; Email</th>
                {meta.potensiCol && <th>{meta.potensiCol}</th>}
                <th>Marketing &amp; Kunjungan</th>
                <th>Monitoring Rutin</th>
                <th>Komentar</th>
                {canWrite && <th>Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={colCount} style={{ textAlign: 'center', color: 'var(--g-color-text-secondary)' }}>
                    Belum ada data pada {meta.label}.
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => {
                  const recordComments = commentsFor(myComments, 'PROSPEK', r.id, currentUser.id);
                  return (
                    <React.Fragment key={r.id}>
                      <tr>
                        <td>{i + 1}</td>
                        <td style={{ fontWeight: 600 }}>{r.nama}</td>
                        {meta.jumlahCol && <td>{r.jumlah ?? '-'}</td>}
                        <td>
                          <div>{r.alamat || '-'}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
                            {r.wilayah ? `${r.wilayah}, ` : ''}{r.kota}
                          </div>
                        </td>
                        <td>
                          <div>{r.kontak_person ? `${r.kontak_person} • ` : ''}{r.no_hp_kantor || '-'}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>{r.alamat_email || '-'}</div>
                        </td>
                        {meta.potensiCol && <td>{r.potensi || '-'}</td>}
                        <td>
                          <div><strong>{r.marketing_pic}</strong> ({r.tanggal_kunjungan})</div>
                          <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>{r.keterangan_kunjungan || '-'}</div>
                        </td>
                        <td>{r.monitoring_rutin || '-'}</td>
                        <td>
                          <CommentCountButton
                            count={recordComments.length}
                            onClick={() =>
                              setOpenCommentId(openCommentId === r.id ? null : r.id)
                            }
                          />
                        </td>
                        {canWrite && (
                          <td>
                            <button
                              type="button"
                              className="g-btn g-btn-danger"
                              style={{ height: 28, padding: '0 8px' }}
                              onClick={() => void handleDelete(r.id)}
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        )}
                      </tr>
                      {openCommentId === r.id && (
                        <tr>
                          <td colSpan={colCount} style={{ background: 'var(--g-color-base-generic)' }}>
                            <CommentThread
                              employeeId={currentUser.id}
                              section="PROSPEK"
                              recordId={r.id}
                              comments={myComments}
                              canComment={false}
                              onCreated={() => undefined}
                              label="Komentar Atasan"
                            />
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
