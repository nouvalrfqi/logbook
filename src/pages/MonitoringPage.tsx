import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldAlert, RefreshCw, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { monitoringService } from '../services/monitoringService';
import { MonitoringArea, MonitoringTarget } from '../types/logbook';
import { MonitoringFilters } from '../components/monitoring/MonitoringFilters';
import { MonitoringSummary } from '../components/monitoring/MonitoringSummary';
import { AreaSection } from '../components/monitoring/AreaSection';
import {
  MonitorFilters,
  MonitorStatus,
  filterEmployees,
} from '../components/monitoring/monitoringUtils';
import { clearReviewFlow } from '../router/reviewFlow';

export const MonitoringPage: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [employees, setEmployees] = useState<MonitoringTarget[]>([]);
  const [areas, setAreas] = useState<MonitoringArea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isBm = currentUser?.role === 'BM';
  const canReview = currentUser?.role === 'BM' || currentUser?.role === 'RCEO';

  const statusParam = searchParams.get('status');
  const status: MonitorStatus =
    statusParam === 'attention' || statusParam === 'complete' ? statusParam : 'all';

  const filters: MonitorFilters = useMemo(
    () => ({
      areaId: null,
      branchFilterId: null,
      role: 'ALL',
      status,
      query: searchParams.get('q') || '',
    }),
    [searchParams, status]
  );

  const load = useCallback(async () => {
    if (!canReview) return;
    setLoading(true);
    setError(null);
    try {
      const [employeeList, orgTree] = await Promise.all([
        monitoringService.listEmployees(),
        monitoringService.listOrgTree(),
      ]);
      setEmployees(employeeList);
      setAreas(orgTree);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data monitoring.');
    } finally {
      setLoading(false);
    }
  }, [canReview]);

  useEffect(() => {
    clearReviewFlow();
    void load();
  }, [load]);

  const updateFilters = (patch: Partial<MonitorFilters>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(
          typeof window !== 'undefined' ? window.location.search : prev
        );
        if ('status' in patch) {
          if (!patch.status || patch.status === 'all') next.delete('status');
          else next.set('status', patch.status);
        }
        if ('query' in patch) {
          if (!patch.query) next.delete('q');
          else next.set('q', patch.query);
        }
        return next;
      },
      { replace: true }
    );
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const filteredEmployees = useMemo(
    () => filterEmployees(employees, filters, areas),
    [employees, filters, areas]
  );

  const hasFilter = filters.status !== 'all' || filters.query.trim() !== '';

  const visibleAreas = useMemo(() => {
    const branchIdsWithMatches = new Set(
      filteredEmployees
        .map((employee) => employee.branch_id)
        .filter((branchId): branchId is number => branchId !== null)
    );

    return areas
      .map((area) => ({
        ...area,
        branches: area.branches.filter(
          (branch) => !hasFilter || branchIdsWithMatches.has(branch.id)
        ),
      }))
      .filter((area) => area.branches.length > 0);
  }, [areas, filteredEmployees, hasFilter]);

  const branchCount = visibleAreas.reduce((sum, area) => sum + area.branches.length, 0);

  if (!currentUser || !canReview) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <ShieldAlert size={20} style={{ color: 'var(--g-color-base-danger)' }} />
        <span>Akses ditolak. Halaman ini untuk Branch Manager dan RCEO.</span>
      </div>
    );
  }

  const scopeLabel = isBm ? currentUser.branch_name || 'Cabang Anda' : 'Seluruh Cabang';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Users size={19} /> Monitoring Pegawai
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Pilih area lalu cabang untuk melihat BM, staff, dan progres logbook.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="g-badge g-badge-brand">Cakupan: {scopeLabel}</span>
          <button type="button" className="g-btn g-btn-outlined" onClick={() => void load()}>
            <RefreshCw size={14} /> Muat Ulang
          </button>
        </div>
      </div>

      {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}
      {loading && <div style={{ fontSize: 13, color: 'var(--g-color-text-secondary)' }}>Memuat…</div>}

      {!loading && (
        <>
          <MonitoringFilters filters={filters} onChange={updateFilters} onReset={resetFilters} />

          <MonitoringSummary
            employees={filteredEmployees}
            areas={visibleAreas}
            branchCount={branchCount}
          />

          {filteredEmployees.length === 0 && (
            <div className="g-card" style={{ padding: 18, fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
              Tidak ada pegawai yang cocok dengan filter. Coba ubah status/pencarian atau reset filter.
            </div>
          )}

          {visibleAreas.length === 0 ? (
            <div className="g-card" style={{ padding: 18, fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
              Tidak ada area/cabang dalam cakupan.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {visibleAreas.map((area) => {
                const branchIds = new Set(area.branches.map((branch) => branch.id));
                const areaEmployees = filteredEmployees.filter(
                  (employee) =>
                    employee.branch_id !== null && branchIds.has(employee.branch_id)
                );
                return (
                  <AreaSection
                    key={area.id}
                    area={area}
                    employees={areaEmployees}
                    onOpenBranch={(branchId) => navigate(`/manajemen/cabang/${branchId}`)}
                    forceOpen={hasFilter}
                    defaultOpen={areas.length === 1}
                  />
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};
