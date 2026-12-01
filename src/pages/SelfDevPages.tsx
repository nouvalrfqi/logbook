import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { logbookService } from '../services/logbookService';

function useMutation() {
  const { refresh } = useDatabase();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan.');
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, run };
}

/* ============================================================================
   1. My Hope (An Inspiration) - Halaman 6-7
   ============================================================================ */
export const MyHopePage: React.FC = () => {
  const { currentUser, can } = useAuth();
  const { db } = useDatabase();
  const { busy, error, run } = useMutation();
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');

  if (!currentUser) return null;
  const canWrite = can('logbook.write');
  const rows = db.myHopes.filter((h) => h.employee_id === currentUser.id);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await logbookService.createMyHope({ judul: judul || 'Inspirasi Pribadi', isi_harapan: isi });
      setJudul('');
      setIsi('');
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>My Hope (An Inspiration)</h2>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
          Halaman 6–7 PDF — Catatan harapan & inspirasi pegawai.
        </p>
      </div>

      {canWrite && (
        <form onSubmit={handleAdd} className="g-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="g-input" placeholder="Judul harapan / inspirasi..." value={judul} onChange={(e) => setJudul(e.target.value)} />
          <textarea className="g-textarea" rows={3} placeholder="Tuliskan harapan dan inspirasi Anda..." value={isi} onChange={(e) => setIsi(e.target.value)} required />
          {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}
          <div>
            <button type="submit" className="g-btn g-btn-primary" disabled={busy}>
              <Plus size={15} /> {busy ? 'Menyimpan…' : 'Simpan Harapan'}
            </button>
          </div>
        </form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
        {rows.map((h) => (
          <div key={h.id} className="g-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 14 }}>{h.judul}</strong>
              {canWrite && (
                <button
                  type="button"
                  className="g-btn g-btn-danger"
                  style={{ height: 26, padding: '0 8px' }}
                  onClick={() => void run(() => logbookService.deleteMyHope(h.id))}
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--g-color-text-complementary)' }}>{h.isi_harapan}</p>
            <span style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>Dibuat: {h.created_at}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   2. Dominan Activity - Halaman 8-12
   ============================================================================ */
export const DominanActivityPage: React.FC = () => {
  const { currentUser, can } = useAuth();
  const { db } = useDatabase();
  const { busy, error, run } = useMutation();
  const [aktivitas, setAktivitas] = useState('');
  const [start, setStart] = useState('2026-10-01');
  const [finish, setFinish] = useState('2026-12-31');
  const [realisasi, setRealisasi] = useState('');

  if (!currentUser) return null;
  const canWrite = can('logbook.write');
  const rows = db.dominantActivities.filter((d) => d.employee_id === currentUser.id);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await logbookService.createDominant({
        aktivitas,
        periode_start: start,
        periode_finish: finish,
        realisasi,
      });
      setAktivitas('');
      setRealisasi('');
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Dominan Activity</h2>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
          Halaman 8–12 PDF — Aktivitas dominan & realisasi per 3 bulan.
        </p>
      </div>

      {canWrite && (
        <form onSubmit={handleAdd} className="g-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12 }}>
            <input className="g-input" placeholder="Aktivitas dominan..." value={aktivitas} onChange={(e) => setAktivitas(e.target.value)} required />
            <input type="date" className="g-input" value={start} onChange={(e) => setStart(e.target.value)} required />
            <input type="date" className="g-input" value={finish} onChange={(e) => setFinish(e.target.value)} required />
          </div>
          <input className="g-input" placeholder="Realisasi per 3 bulan..." value={realisasi} onChange={(e) => setRealisasi(e.target.value)} />
          {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}
          <div>
            <button type="submit" className="g-btn g-btn-primary" disabled={busy}>
              <Plus size={15} /> {busy ? 'Menyimpan…' : 'Tambah Aktivitas'}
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
                <th>Dominan Activity</th>
                <th>Periode</th>
                <th>Realisasi Per 3 Bulan</th>
                {canWrite && <th>Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id}>
                  <td>{i + 1}</td>
                  <td>{r.aktivitas}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{r.periode_start} s/d {r.periode_finish}</td>
                  <td>{r.realisasi || '-'}</td>
                  {canWrite && (
                    <td>
                      <button type="button" className="g-btn g-btn-danger" style={{ height: 28, padding: '0 8px' }} onClick={() => void run(() => logbookService.deleteDominant(r.id))}>
                        <Trash2 size={13} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. Target 1 Bulan s.d. 1 Tahun Personal & Review - Halaman 13-14
   ============================================================================ */
export const TargetPersonalPage: React.FC = () => {
  const { currentUser, can } = useAuth();
  const { db } = useDatabase();
  const { busy, error, run } = useMutation();
  const [start, setStart] = useState('2026-01-01');
  const [finish, setFinish] = useState('2026-12-31');
  const [target, setTarget] = useState('');
  const [review, setReview] = useState('');

  if (!currentUser) return null;
  const canWrite = can('logbook.write');
  const rows = db.personalTargets.filter((t) => t.employee_id === currentUser.id);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await logbookService.createPersonalTarget({
        periode_start: start,
        periode_finish: finish,
        target_personal: target,
        review_evaluasi: review,
      });
      setTarget('');
      setReview('');
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Target 1 Bulan s.d. 1 Tahun Personal & Evaluasi</h2>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
          Halaman 13–14 PDF — Target jangka menengah/tahunan beserta review evaluasi.
        </p>
      </div>

      {canWrite && (
        <form onSubmit={handleAdd} className="g-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input type="date" className="g-input" value={start} onChange={(e) => setStart(e.target.value)} required />
            <input type="date" className="g-input" value={finish} onChange={(e) => setFinish(e.target.value)} required />
          </div>
          <textarea className="g-textarea" rows={2} placeholder="Target 1 Bulan s.d. 1 Tahun Personal..." value={target} onChange={(e) => setTarget(e.target.value)} required />
          <textarea className="g-textarea" rows={2} placeholder="Review dan Evaluasi..." value={review} onChange={(e) => setReview(e.target.value)} />
          {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}
          <div>
            <button type="submit" className="g-btn g-btn-primary" disabled={busy}>
              <Plus size={15} /> {busy ? 'Menyimpan…' : 'Tambah Target'}
            </button>
          </div>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rows.map((r) => (
          <div key={r.id} className="g-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="g-badge g-badge-brand">{r.periode_start} s/d {r.periode_finish}</span>
              {canWrite && (
                <button type="button" className="g-btn g-btn-danger" style={{ height: 26, padding: '0 8px' }} onClick={() => void run(() => logbookService.deletePersonalTarget(r.id))}>
                  <Trash2 size={13} />
                </button>
              )}
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>{r.target_personal}</div>
            <div style={{ fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
              <strong>Review & Evaluasi:</strong> {r.review_evaluasi || 'Belum ada evaluasi'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   4. Plan & Riil (Hari/Minggu/Bulan), Konseling, Komitmen - Halaman 15-19
   ============================================================================ */
export const PlanRiilPage: React.FC = () => {
  const { currentUser, can } = useAuth();
  const { db } = useDatabase();
  const { busy, error, run } = useMutation();
  const [tipe, setTipe] = useState<'HARI' | 'MINGGU' | 'BULAN'>('MINGGU');
  const [tanggal, setTanggal] = useState(new Date().toISOString().slice(0, 10));
  const [plan, setPlan] = useState('');
  const [riil, setRiil] = useState('');
  const [konseling, setKonseling] = useState('');
  const [komitmen, setKomitmen] = useState('');

  if (!currentUser) return null;
  const canWrite = can('logbook.write');
  const rows = db.planRealisasiLogs.filter((l) => l.employee_id === currentUser.id);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await logbookService.createPlanRiil({
        tipe_periode: tipe,
        tanggal_periode: tanggal,
        plan_rencana: plan,
        riil_realisasi: riil,
        konseling,
        komitmen,
      });
      setPlan('');
      setRiil('');
      setKonseling('');
      setKomitmen('');
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Plan & Riil (Hari/Minggu/Bulan), Konseling & Komitmen</h2>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
          Halaman 15–19 PDF — Perbandingan rencana vs realisasi serta catatan konseling.
        </p>
      </div>

      {canWrite && (
        <form onSubmit={handleAdd} className="g-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <select className="g-select" value={tipe} onChange={(e) => setTipe(e.target.value as 'HARI' | 'MINGGU' | 'BULAN')}>
              <option value="HARI">Harian</option>
              <option value="MINGGU">Mingguan</option>
              <option value="BULAN">Bulanan</option>
            </select>
            <input type="date" className="g-input" value={tanggal} onChange={(e) => setTanggal(e.target.value)} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <textarea className="g-textarea" rows={3} placeholder="Plan (Rencana)..." value={plan} onChange={(e) => setPlan(e.target.value)} required />
            <textarea className="g-textarea" rows={3} placeholder="Riil (Realisasi)..." value={riil} onChange={(e) => setRiil(e.target.value)} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input className="g-input" placeholder="Catatan Konseling..." value={konseling} onChange={(e) => setKonseling(e.target.value)} />
            <input className="g-input" placeholder="Komitmen..." value={komitmen} onChange={(e) => setKomitmen(e.target.value)} />
          </div>
          {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}
          <div>
            <button type="submit" className="g-btn g-btn-primary" disabled={busy}>
              <Plus size={15} /> {busy ? 'Menyimpan…' : 'Simpan Log Plan & Riil'}
            </button>
          </div>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rows.map((r) => (
          <div key={r.id} className="g-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="g-badge g-badge-brand">{r.tipe_periode}</span>
                <span className="g-badge g-badge-normal">{r.tanggal_periode}</span>
              </div>
              {canWrite && (
                <button type="button" className="g-btn g-btn-danger" style={{ height: 26, padding: '0 8px' }} onClick={() => void run(() => logbookService.deletePlanRiil(r.id))}>
                  <Trash2 size={13} />
                </button>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 13 }}>
              <div style={{ padding: 10, borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
                <strong>Plan:</strong>
                <div style={{ marginTop: 4 }}>{r.plan_rencana}</div>
              </div>
              <div style={{ padding: 10, borderRadius: 8, background: 'var(--g-color-base-generic)' }}>
                <strong>Riil:</strong>
                <div style={{ marginTop: 4 }}>{r.riil_realisasi || '-'}</div>
              </div>
            </div>
            {(r.konseling || r.komitmen) && (
              <div style={{ marginTop: 10, fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>
                {r.konseling && <div><strong>Konseling:</strong> {r.konseling}</div>}
                {r.komitmen && <div><strong>Komitmen:</strong> {r.komitmen}</div>}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
