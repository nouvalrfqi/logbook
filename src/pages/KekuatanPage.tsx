import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useDatabase } from '../context/DatabaseContext';
import { SupervisorSectionNotes } from '../components/comments/SupervisorSectionNotes';
import { commentsForEmployee } from '../utils/supervisorComments';
import { logbookService } from '../services/logbookService';
import { KekuatanKategori, KekuatanTanggapan } from '../types/logbook';
import {
  formatTanggapanDate,
  indexTanggapanByRecord,
  latestTanggapanForRole,
  responderName,
} from '../utils/tanggapan';

const TITLES: Record<KekuatanKategori, { title: string; subtitle: string }> = {
  HATI: { title: 'Kekuatan Hati', subtitle: 'Realisasi Per 3 Bulan' },
  PIKIRAN: { title: 'Kekuatan Pikiran', subtitle: 'Realisasi Per 3 Bulan' },
  FISIK: { title: 'Kekuatan Fisik', subtitle: 'Realisasi Per 3 Bulan' },
};

export const KekuatanPage: React.FC<{ kategori: KekuatanKategori }> = ({ kategori }) => {
  const { currentUser, can } = useAuth();
  const toast = useToast();
  const { db, refresh } = useDatabase();

  const [periodeStart, setPeriodeStart] = useState('2026-10-01');
  const [periodeFinish, setPeriodeFinish] = useState('2026-12-31');
  const [selectedMasterId, setSelectedMasterId] = useState<number>(0);
  const [target, setTarget] = useState('');
  const [realisasi, setRealisasi] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!currentUser) return null;

  const myComments = commentsForEmployee(db.comments, currentUser.id);
  const masters = db.kekuatanMaster.filter((m) => m.kategori === kategori);
  const activeMasterId = selectedMasterId || masters[0]?.id || 0;
  const canWrite = can('logbook.write');
  // BM tidak disupervisi oleh BM lain; logbook BM hanya dikomentari RCEO.
  const showBmColumn = currentUser.role === 'STAFF';
  const columnCount = 6 + (showBmColumn ? 1 : 0) + (canWrite ? 1 : 0);

  const myRows = db.kekuatanRealisasi.filter(
    (r) => r.employee_id === currentUser.id && masters.some((m) => m.id === r.master_id)
  );

  const tanggapanByRecord = indexTanggapanByRecord(db.kekuatanTanggapan);

  const renderTanggapan = (item: KekuatanTanggapan | null) => {
    if (!item) return <span style={{ color: 'var(--g-color-text-hint)' }}>Belum ada</span>;
    return (
      <div style={{ maxWidth: 220 }}>
        <div style={{ fontSize: 12.5 }}>{item.isi}</div>
        <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)', marginTop: 2 }}>
          {responderName(item.responder_id, db.users)} • {formatTanggapanDate(item.created_at)}
        </div>
      </div>
    );
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMasterId) return;
    setBusy(true);
    setError(null);
    try {
      await logbookService.createKekuatan({
        master_id: activeMasterId,
        periode_start: periodeStart,
        periode_finish: periodeFinish,
        target,
        realisasi,
      });
      setTarget('');
      setRealisasi('');
      await refresh();
      toast.success('Realisasi Kekuatan tersimpan.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menyimpan.';
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: number) => {
    setError(null);
    try {
      await logbookService.deleteKekuatan(id);
      await refresh();
      toast.success('Catatan Kekuatan dihapus.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus.';
      setError(message);
      toast.error(message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>{TITLES[kategori].title}</h2>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
          {TITLES[kategori].subtitle}
        </p>
      </div>

      <SupervisorSectionNotes
        employeeId={currentUser.id}
        section="KEKUATAN"
        comments={myComments}
      />

      <div className="g-card" style={{ padding: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
          5 Poin Master {TITLES[kategori].title}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {masters.map((m) => (
            <div
              key={m.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '8px 12px',
                borderRadius: 8,
                background: 'var(--g-color-base-generic)',
                fontSize: 13,
              }}
            >
              <span>
                <strong>{m.nomor_urut}.</strong> {m.deskripsi}
              </span>
              {m.memiliki_target && <span className="g-badge g-badge-brand">Ada Target</span>}
            </div>
          ))}
        </div>
      </div>

      {canWrite && (
        <form onSubmit={handleAdd} className="g-card" style={{ padding: 18 }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
            Tambah Catatan Realisasi Per 3 Bulan
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 12,
              marginBottom: 12,
            }}
          >
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>
                Poin {TITLES[kategori].title}
              </label>
              <select
                className="g-select"
                value={activeMasterId}
                onChange={(e) => setSelectedMasterId(Number(e.target.value))}
              >
                {masters.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nomor_urut}. {m.deskripsi.slice(0, 55)}
                    {m.deskripsi.length > 55 ? '...' : ''}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Start</label>
              <input
                type="date"
                className="g-input"
                value={periodeStart}
                onChange={(e) => setPeriodeStart(e.target.value)}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Finish</label>
              <input
                type="date"
                className="g-input"
                value={periodeFinish}
                onChange={(e) => setPeriodeFinish(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Target</label>
              <input className="g-input" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Contoh: Khatam 1x/bulan" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>
                Realisasi Per 3 Bulan
              </label>
              <input
                className="g-input"
                value={realisasi}
                onChange={(e) => setRealisasi(e.target.value)}
                placeholder="Contoh: Tercapai 90%"
                required
              />
            </div>
          </div>

          {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)', marginBottom: 8 }}>{error}</div>}

          <button type="submit" className="g-btn g-btn-primary" disabled={busy}>
            <Plus size={15} />
            <span>{busy ? 'Menyimpan…' : 'Simpan Realisasi'}</span>
          </button>
        </form>
      )}

      <div className="g-card" style={{ padding: 16 }}>
        <div className="g-table-wrap">
          <table className="g-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Poin {TITLES[kategori].title}</th>
                <th>Periode</th>
                <th>Target</th>
                <th>Realisasi</th>
                {showBmColumn && <th>Tanggapan BM</th>}
                <th>Tanggapan RCEO</th>
                {canWrite && <th>Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {myRows.length === 0 ? (
                <tr>
                  <td colSpan={columnCount} style={{ textAlign: 'center', color: 'var(--g-color-text-secondary)' }}>
                    Belum ada catatan realisasi.
                  </td>
                </tr>
              ) : (
                myRows.map((row, i) => {
                  const m = masters.find((x) => x.id === row.master_id);
                  const tanggapanList = tanggapanByRecord.get(row.id) ?? [];
                  const bm = latestTanggapanForRole(tanggapanList, db.users, 'BM');
                  const rceo = latestTanggapanForRole(tanggapanList, db.users, 'RCEO');
                  return (
                    <tr key={row.id}>
                      <td>{i + 1}</td>
                      <td style={{ maxWidth: 280 }}>{m?.deskripsi}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {row.periode_start} s/d {row.periode_finish}
                      </td>
                      <td>{row.target || '-'}</td>
                      <td>{row.realisasi}</td>
                      {showBmColumn && <td>{renderTanggapan(bm)}</td>}
                      <td>{renderTanggapan(rceo)}</td>
                      {canWrite && (
                        <td>
                          <button
                            type="button"
                            onClick={() => void handleDelete(row.id)}
                            className="g-btn g-btn-danger"
                            style={{ height: 28, padding: '0 8px' }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <p style={{ margin: '10px 0 0', fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
          {showBmColumn
            ? 'Tanggapan BM dan RCEO bersifat read-only bagi pegawai. Tanggapan ditambahkan melalui Monitoring Pegawai → pilih cabang → pilih pegawai.'
            : 'Tanggapan RCEO bersifat read-only bagi pegawai. Tanggapan ditambahkan melalui Monitoring Pegawai → pilih cabang → pilih pegawai oleh RCEO.'}
        </p>
      </div>
    </div>
  );
};
