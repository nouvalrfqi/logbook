import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ShieldAlert, RefreshCw, FileBarChart, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { monitoringService, EmployeeLogbook } from '../services/monitoringService';
import { RecapHeader } from '../components/recap/RecapHeader';
import { RecapSectionNav, RecapNavItem } from '../components/recap/RecapSectionNav';
import { RecapSectionsProvider } from '../components/recap/RecapSectionsContext';
import { RecapKekuatan } from '../components/recap/RecapKekuatan';
import { RecapMyHope } from '../components/recap/RecapMyHope';
import { RecapDominant } from '../components/recap/RecapDominant';
import { RecapPersonalTarget } from '../components/recap/RecapPersonalTarget';
import { RecapPlanRiil } from '../components/recap/RecapPlanRiil';
import { RecapRencanaGrid } from '../components/recap/RecapRencanaGrid';
import { RecapProspek } from '../components/recap/RecapProspek';
import { sectionCounts } from '../components/recap/recapUtils';
import { Breadcrumbs } from '../components/monitoring/Breadcrumbs';
import { captureMainScroll, restoreMainScroll } from '../utils/scroll';

export const RekapLaporanPage: React.FC = () => {
  const { currentUser } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const params = useParams();
  const branchId = Number(params.branchId) || null;
  const employeeId = Number(params.employeeId) || null;

  const [logbook, setLogbook] = useState<EmployeeLogbook | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const canReview = currentUser?.role === 'BM' || currentUser?.role === 'RCEO';

  const load = useCallback(
    async (options: { silent?: boolean } = {}) => {
      if (!canReview || employeeId === null) return;
      const scrollTop = captureMainScroll();
      if (!options.silent) setInitialLoading(true);
      setError(null);
      try {
        const result = await monitoringService.getEmployeeLogbook(employeeId);
        setLogbook(result);
        restoreMainScroll(scrollTop);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Gagal memuat logbook pegawai.';
        setError(message);
        toast.error(message);
      } finally {
        if (!options.silent) setInitialLoading(false);
      }
    },
    // toast tidak dimasukkan agar callback stabil; nilainya hanya untuk notifikasi.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [canReview, employeeId]
  );

  useEffect(() => {
    void load();
  }, [load]);

  const refresh = useCallback(() => {
    void load({ silent: true });
  }, [load]);

  if (!currentUser || !canReview) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <ShieldAlert size={20} style={{ color: 'var(--g-color-base-danger)' }} />
        <span>Akses ditolak. Halaman ini untuk Branch Manager dan RCEO.</span>
      </div>
    );
  }

  if (branchId === null || employeeId === null) {
    return <Navigate to="/manajemen" replace />;
  }

  if (initialLoading) {
    return <div style={{ fontSize: 13, color: 'var(--g-color-text-secondary)' }}>Memuat…</div>;
  }

  if (error || !logbook) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{error || 'Data pegawai tidak ditemukan.'}</div>
        <div>
          <button type="button" className="g-btn g-btn-outlined" onClick={() => navigate('/manajemen')}>
            <ArrowLeft size={14} /> Kembali ke Monitoring
          </button>
        </div>
      </div>
    );
  }

  if (Number(logbook.employee.branch_id) !== branchId) {
    return <Navigate to="/manajemen" replace />;
  }

  const data = logbook.data;
  const comments = logbook.comments;
  const counts = sectionCounts(data);
  const showBmColumn = logbook.employee.role === 'STAFF';

  const navItems: RecapNavItem[] = [
    { id: 'section-kekuatan', label: 'Kekuatan', count: counts.kekuatan },
    { id: 'section-my-hope', label: 'My Hope', count: counts.myHope },
    { id: 'section-dominant', label: 'Dominan', count: counts.dominant },
    { id: 'section-target', label: 'Target', count: counts.target },
    { id: 'section-plan', label: 'Plan & Riil', count: counts.plan },
    { id: 'section-rencana', label: 'Rencana Kerja', count: counts.rencana },
    { id: 'section-prospek', label: 'Prospek', count: counts.prospek },
  ];

  const openSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: true }));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      })
    );
  };

  const sectionsValue = {
    open: openSections,
    toggle: (id: string) =>
      setOpenSections((prev) => ({ ...prev, [id]: !prev[id] })),
    openSection,
  };

  const openAll = () => {
    setOpenSections(Object.fromEntries(navItems.map((item) => [item.id, true])));
  };

  const closeAll = () => {
    setOpenSections({});
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Breadcrumbs
        items={[
          { label: 'Monitoring', to: '/manajemen' },
          { label: `Area : ${logbook.employee.area_name || '-'}` },
          {
            label: `Cabang : ${logbook.employee.branch_name || '-'}`,
            to: `/manajemen/cabang/${branchId}`,
          },
          { label: logbook.employee.nama },
        ]}
      />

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
            {logbook.employee.nama} · {logbook.employee.jabatan} · NIP {logbook.employee.nip}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="g-btn g-btn-outlined"
            onClick={() => navigate(`/manajemen/cabang/${branchId}`)}
          >
            <ArrowLeft size={14} /> Kembali ke Cabang
          </button>
          <button type="button" className="g-btn g-btn-outlined" onClick={refresh}>
            <RefreshCw size={14} /> Muat Ulang
          </button>
        </div>
      </div>

      <RecapHeader employee={logbook.employee} data={data} comments={comments} />

      <RecapSectionsProvider value={sectionsValue}>
        <RecapSectionNav
          items={navItems}
          onSelect={openSection}
          onOpenAll={openAll}
          onCloseAll={closeAll}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <RecapKekuatan
            data={data}
            comments={comments}
            employeeId={employeeId}
            canComment
            onChanged={refresh}
            showBmColumn={showBmColumn}
          />
          <RecapMyHope data={data} comments={comments} employeeId={employeeId} canComment onChanged={refresh} />
          <RecapDominant data={data} comments={comments} employeeId={employeeId} canComment onChanged={refresh} />
          <RecapPersonalTarget
            data={data}
            comments={comments}
            employeeId={employeeId}
            canComment
            onChanged={refresh}
          />
          <RecapPlanRiil data={data} comments={comments} employeeId={employeeId} canComment onChanged={refresh} />
          <RecapRencanaGrid
            data={data}
            comments={comments}
            employeeId={employeeId}
            canComment
            onChanged={refresh}
          />
          <RecapProspek data={data} comments={comments} employeeId={employeeId} canComment onChanged={refresh} />
        </div>
      </RecapSectionsProvider>
    </div>
  );
};
