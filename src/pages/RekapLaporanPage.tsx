import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldAlert, RefreshCw, FileBarChart, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { monitoringService, EmployeeLogbook } from '../services/monitoringService';
import { CommentThread } from '../components/CommentThread';
import {
  KekuatanKategori,
  LogbookSection,
  MonitoringTarget,
} from '../types/logbook';

const KATEGORI_LABEL: Record<KekuatanKategori, string> = {
  HATI: 'Kekuatan Hati',
  PIKIRAN: 'Kekuatan Pikiran',
  FISIK: 'Kekuatan Fisik',
};
const KATEGORI_ORDER: KekuatanKategori[] = ['HATI', 'PIKIRAN', 'FISIK'];

const SectionCard: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => (
  <div className="g-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div>
      <div style={{ fontSize: 15, fontWeight: 700 }}>{title}</div>
      {subtitle && <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>{subtitle}</div>}
    </div>
    {children}
  </div>
);

const RecordBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ padding: 12, borderRadius: 10, background: 'var(--g-color-base-generic)', display: 'flex', flexDirection: 'column', gap: 8 }}>
    {children}
  </div>
);

export const RekapLaporanPage: React.FC = () => {
  const { currentUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const employeeParam = Number(searchParams.get('employee')) || null;
  const [employees, setEmployees] = useState<MonitoringTarget[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(employeeParam);
  const [logbook, setLogbook] = useState<EmployeeLogbook | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const canReview = currentUser?.role === 'BM' || currentUser?.role === 'RCEO';

  const loadEmployees = useCallback(async () => {
    if (!canReview) return;
    setLoading(true);
    setError(null);
    try {
      const list = await monitoringService.listEmployees();
      setEmployees(list);
      setSelectedId((prev) => {
        if (prev !== null && list.some((emp) => emp.id === prev)) return prev;
        return list[0]?.id ?? null;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat pegawai.');
    } finally {
      setLoading(false);
    }
  }, [canReview]);

  const loadLogbook = useCallback(async (employeeId: number) => {
    setLoading(true);
    setError(null);
    try {
      setLogbook(await monitoringService.getEmployeeLogbook(employeeId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat logbook pegawai.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEmployees();
  }, [loadEmployees]);

  // URL ?employee=... menjadi sumber pilihan (mis. dari tombol Rekap di Monitoring).
  useEffect(() => {
    if (employeeParam !== null && employees.some((emp) => emp.id === employeeParam)) {
      setSelectedId(employeeParam);
    }
  }, [employeeParam, employees]);

  // Pertahankan URL saat pegawai dipilih agar refresh tidak kehilangan konteks.
  useEffect(() => {
    if (selectedId !== null && !searchParams.get('employee')) {
      setSearchParams({ employee: String(selectedId) }, { replace: true });
    }
  }, [selectedId, searchParams, setSearchParams]);

  useEffect(() => {
    if (selectedId !== null) void loadLogbook(selectedId);
    else setLogbook(null);
  }, [selectedId, loadLogbook]);

  if (!currentUser || !canReview) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <ShieldAlert size={20} style={{ color: 'var(--g-color-base-danger)' }} />
        <span>Akses ditolak. Halaman ini untuk Branch Manager dan RCEO.</span>
      </div>
    );
  }

  const reload = async () => {
    if (selectedId !== null) await loadLogbook(selectedId);
  };

  const data = logbook?.data;
  const comments = logbook?.comments ?? [];
  const selected = employees.find((emp) => emp.id === selectedId) ?? null;

  const section = (
    title: string,
    subtitle: string,
    sectionKey: LogbookSection,
    records: Array<{ id: number; node: React.ReactNode }>
  ) => (
    <SectionCard title={title} subtitle={subtitle}>
      <CommentThread
        employeeId={selectedId!}
        section={sectionKey}
        recordId={null}
        comments={comments}
        canComment
        onCreated={reload}
        label="Komentar Section"
      />
      {records.length === 0 ? (
        <div style={{ fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>Belum ada catatan.</div>
      ) : (
        records.map((record) => (
          <RecordBox key={`${sectionKey}-${record.id}`}>
            {record.node}
            <CommentThread
              employeeId={selectedId!}
              section={sectionKey}
              recordId={record.id}
              comments={comments}
              canComment
              onCreated={reload}
              label="Komentar"
            />
          </RecordBox>
        ))
      )}
    </SectionCard>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileBarChart size={19} /> Rekap &amp; Komentar Supervisi
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Tinjau seluruh section logbook pegawai dan berikan komentar append-only.
          </p>
        </div>
        <button type="button" className="g-btn g-btn-outlined" onClick={() => void reload()}>
          <RefreshCw size={14} /> Muat Ulang
        </button>
      </div>

      <div className="g-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label style={{ fontSize: 12, fontWeight: 600 }}>Pilih Pegawai</label>
        {employees.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--g-color-text-secondary)', fontSize: 13 }}>
            <Users size={16} /> Belum ada pegawai dalam cakupan.
          </div>
        ) : (
          <>
            <select
              className="g-select"
              value={selectedId ?? ''}
              onChange={(e) => {
                const id = Number(e.target.value);
                setSelectedId(id);
                setSearchParams({ employee: String(id) }, { replace: true });
              }}
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {`${emp.nama} — ${emp.jabatan} — ${emp.branch_name || '-'}${emp.area_name ? ` (${emp.area_name})` : ''}`}
                </option>
              ))}
            </select>
            {selected && (
              <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
                Role <strong>{selected.role}</strong> • NIP {selected.nip} • {selected.area_name || '-'} / {selected.branch_name || '-'}
              </div>
            )}
          </>
        )}
      </div>

      {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}
      {loading && <div style={{ fontSize: 13, color: 'var(--g-color-text-secondary)' }}>Memuat…</div>}

      {!loading && selectedId !== null && data && (
        <>
          {KATEGORI_ORDER.map((kategori) => {
            const masterIds = new Set(data.kekuatanMaster.filter((m) => m.kategori === kategori).map((m) => m.id));
            const records = data.kekuatanRealisasi.filter((record) => masterIds.has(record.master_id));
            if (records.length === 0) return null;
            return (
              <SectionCard key={kategori} title={KATEGORI_LABEL[kategori]} subtitle="Realisasi per 3 bulan">
                {records.map((record) => {
                  const master = data.kekuatanMaster.find((m) => m.id === record.master_id);
                  return (
                    <RecordBox key={`KEKUATAN-${record.id}`}>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>
                        {master ? `${master.nomor_urut}. ${master.deskripsi}` : `Poin #${record.master_id}`}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
                        {record.periode_start} s/d {record.periode_finish}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8 }}>
                        <div><div style={{ fontSize: 11, fontWeight: 600 }}>Target</div><div style={{ fontSize: 13 }}>{record.target || '-'}</div></div>
                        <div><div style={{ fontSize: 11, fontWeight: 600 }}>Realisasi</div><div style={{ fontSize: 13 }}>{record.realisasi || '-'}</div></div>
                      </div>
                      <CommentThread
                        employeeId={selectedId}
                        section="KEKUATAN"
                        recordId={record.id}
                        comments={comments}
                        canComment
                        onCreated={reload}
                      />
                    </RecordBox>
                  );
                })}
              </SectionCard>
            );
          })}

          {section(
            'My Hope',
            'Harapan & inspirasi',
            'MY_HOPE',
            data.myHopes.map((item) => ({
              id: item.id,
              node: (
                <>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{item.judul || '-'}</div>
                  <div style={{ fontSize: 13 }}>{item.isi_harapan}</div>
                </>
              ),
            }))
          )}

          {section(
            'Dominan Activity',
            'Aktivitas & realisasi',
            'DOMINANT_ACTIVITY',
            data.dominantActivities.map((item) => ({
              id: item.id,
              node: (
                <>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{item.aktivitas}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>{item.periode_start} s/d {item.periode_finish}</div>
                  <div style={{ fontSize: 13 }}>{item.realisasi || '-'}</div>
                </>
              ),
            }))
          )}

          {section(
            'Target Personal',
            'Target 1 bulan s.d. 1 tahun',
            'PERSONAL_TARGET',
            data.personalTargets.map((item) => ({
              id: item.id,
              node: (
                <>
                  <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>{item.periode_start} s/d {item.periode_finish}</div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{item.target_personal}</div>
                  <div style={{ fontSize: 13 }}>Review: {item.review_evaluasi || '-'}</div>
                </>
              ),
            }))
          )}

          {section(
            'Plan & Riil',
            'Harian/mingguan/bulanan + konseling',
            'PLAN_RIIL',
            data.planRealisasiLogs.map((item) => ({
              id: item.id,
              node: (
                <>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{item.tipe_periode} • {item.tanggal_periode}</div>
                  <div style={{ fontSize: 13 }}>Plan: {item.plan_rencana || '-'}</div>
                  <div style={{ fontSize: 13 }}>Riil: {item.riil_realisasi || '-'}</div>
                  {(item.konseling || item.komitmen) && (
                    <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
                      {item.konseling && <div>Konseling: {item.konseling}</div>}
                      {item.komitmen && <div>Komitmen: {item.komitmen}</div>}
                    </div>
                  )}
                </>
              ),
            }))
          )}

          {section(
            'Rencana Kerja Tahunan',
            'Program kerja & matriks P/R',
            'RENCANA_KERJA',
            data.rencanaKerjaTahunan.map((item) => ({
              id: item.id,
              node: (
                <>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{item.tahun} • {item.program}</div>
                  <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>{item.keterangan || '-'}</div>
                  <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
                    Sel terisi: {Object.keys(item.grid).length}
                  </div>
                </>
              ),
            }))
          )}

          {section(
            'Pipeline Prospek',
            'Seluruh kategori prospek',
            'PROSPEK',
            data.prospekItems.map((item) => ({
              id: item.id,
              node: (
                <>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{item.nama} <span className="g-badge g-badge-brand">{item.kategori}</span></div>
                  <div style={{ fontSize: 12, color: 'var(--g-color-text-secondary)' }}>
                    {item.alamat || '-'}{item.kota ? `, ${item.kota}` : ''}
                  </div>
                  <div style={{ fontSize: 12 }}>{item.potensi || '-'}</div>
                </>
              ),
            }))
          )}
        </>
      )}
    </div>
  );
};
