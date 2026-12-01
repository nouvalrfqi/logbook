import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldAlert, RefreshCw, FileBarChart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { monitoringService, EmployeeLogbook } from '../services/monitoringService';
import { MonitoringTarget } from '../types/logbook';
import { RecapHeader } from '../components/recap/RecapHeader';
import { RecapSectionNav, RecapNavItem } from '../components/recap/RecapSectionNav';
import { RecapKekuatan } from '../components/recap/RecapKekuatan';
import { RecapMyHope } from '../components/recap/RecapMyHope';
import { RecapDominant } from '../components/recap/RecapDominant';
import { RecapPersonalTarget } from '../components/recap/RecapPersonalTarget';
import { RecapPlanRiil } from '../components/recap/RecapPlanRiil';
import { RecapRencanaGrid } from '../components/recap/RecapRencanaGrid';
import { RecapProspek } from '../components/recap/RecapProspek';
import { sectionCounts } from '../components/recap/recapUtils';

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

  const selectEmployee = (id: number) => {
    setSelectedId(id);
    setSearchParams({ employee: String(id) }, { replace: true });
  };

  const data = logbook?.data ?? null;
  const comments = logbook?.comments ?? [];
  const counts = data ? sectionCounts(data) : null;
  const showBmColumn = logbook?.employee.role === 'STAFF';

  const navItems: RecapNavItem[] = counts
    ? [
        { id: 'section-kekuatan', label: 'Kekuatan', count: counts.kekuatan },
        { id: 'section-my-hope', label: 'My Hope', count: counts.myHope },
        { id: 'section-dominant', label: 'Dominan', count: counts.dominant },
        { id: 'section-target', label: 'Target', count: counts.target },
        { id: 'section-plan', label: 'Plan & Riil', count: counts.plan },
        { id: 'section-rencana', label: 'Rencana Kerja', count: counts.rencana },
        { id: 'section-prospek', label: 'Prospek', count: counts.prospek },
      ]
    : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 19,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <FileBarChart size={19} /> Rekap &amp; Komentar Supervisi
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Tinjau data tiap section persis seperti yang diisi pegawai, beri komentar per record,
            dan edit komentar Anda sendiri.
          </p>
        </div>
        <button type="button" className="g-btn g-btn-outlined" onClick={() => void reload()}>
          <RefreshCw size={14} /> Muat Ulang
        </button>
      </div>

      <RecapHeader
        employees={employees}
        selectedId={selectedId}
        onSelect={selectEmployee}
        employee={logbook?.employee ?? null}
        data={data}
        comments={comments}
      />

      {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}
      {loading && <div style={{ fontSize: 13, color: 'var(--g-color-text-secondary)' }}>Memuat…</div>}

      {!loading && selectedId !== null && data && (
        <>
          <RecapSectionNav items={navItems} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <RecapKekuatan
              data={data}
              comments={comments}
              employeeId={selectedId}
              canComment
              onChanged={reload}
              showBmColumn={showBmColumn}
            />
            <RecapMyHope
              data={data}
              comments={comments}
              employeeId={selectedId}
              canComment
              onChanged={reload}
            />
            <RecapDominant
              data={data}
              comments={comments}
              employeeId={selectedId}
              canComment
              onChanged={reload}
            />
            <RecapPersonalTarget
              data={data}
              comments={comments}
              employeeId={selectedId}
              canComment
              onChanged={reload}
            />
            <RecapPlanRiil
              data={data}
              comments={comments}
              employeeId={selectedId}
              canComment
              onChanged={reload}
            />
            <RecapRencanaGrid
              data={data}
              comments={comments}
              employeeId={selectedId}
              canComment
              onChanged={reload}
            />
            <RecapProspek
              data={data}
              comments={comments}
              employeeId={selectedId}
              canComment
              onChanged={reload}
            />
          </div>
        </>
      )}
    </div>
  );
};
