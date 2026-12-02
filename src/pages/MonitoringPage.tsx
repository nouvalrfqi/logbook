import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldAlert, RefreshCw, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { monitoringService } from '../services/monitoringService';
import { MonitoringArea, MonitoringTarget } from '../types/logbook';
import { MonitoringFilters } from '../components/monitoring/MonitoringFilters';
import { MonitoringSummary } from '../components/monitoring/MonitoringSummary';
import { AreaCard } from '../components/monitoring/AreaCard';
import { BranchDrawer } from '../components/monitoring/BranchDrawer';
import {
  MonitorFilters,
  MonitorRoleFilter,
  MonitorStatus,
  employeesForBranch,
  filterEmployees,
} from '../components/monitoring/monitoringUtils';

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
  const roleParam = searchParams.get('role');
  const status: MonitorStatus =
    statusParam === 'attention' || statusParam === 'complete' ? statusParam : 'all';
  const role: MonitorRoleFilter =
    roleParam === 'STAFF' || roleParam === 'BM' ? roleParam : 'ALL';

  const filters: MonitorFilters = useMemo(
    () => ({
      areaId: Number(searchParams.get('area')) || null,
      branchFilterId: Number(searchParams.get('bf')) || null,
      role: isBm ? 'STAFF' : role,
      status,
      query: searchParams.get('q') || '',
    }),
    [searchParams, isBm, role, status]
  );

  const drawerBranchId = Number(searchParams.get('branch')) || null;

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
    void load();
  }, [load]);

  const updateFilters = (patch: Partial<MonitorFilters>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(
          typeof window !== 'undefined' ? window.location.search : prev
        );
        const setOrDelete = (
          key: string,
          value: string | number | null | undefined,
          defaultValue = ''
        ) => {
          if (value === null || value === undefined || value === '' || value === defaultValue) {
            next.delete(key);
          } else {
            next.set(key, String(value));
          }
        };

        if ('areaId' in patch) {
          setOrDelete('area', patch.areaId);
          next.delete('bf');
        }
        if ('branchFilterId' in patch) setOrDelete('bf', patch.branchFilterId);
        if ('role' in patch) setOrDelete('role', patch.role, 'ALL');
        if ('status' in patch) setOrDelete('status', patch.status, 'all');
        if ('query' in patch) setOrDelete('q', patch.query);

        return next;
      },
      { replace: true }
    );
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const openBranch = (branchId: number) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(
          typeof window !== 'undefined' ? window.location.search : prev
        );
        next.set('branch', String(branchId));
        return next;
      },
      { replace: true }
    );
  };

  const closeBranch = () => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(
          typeof window !== 'undefined' ? window.location.search : prev
        );
        next.delete('branch');
        return next;
      },
      { replace: true }
    );
  };

  const filteredEmployees = useMemo(
    () => filterEmployees(employees, filters, areas),
    [employees, filters, areas]
  );

  const hasNarrowFilter =
    filters.role !== 'ALL' || filters.status !== 'all' || filters.query.trim() !== '';

  const visibleAreas = useMemo(() => {
    const branchIdsWithMatches = new Set(
      filteredEmployees
        .map((employee) => employee.branch_id)
        .filter((branchId): branchId is number => branchId !== null)
    );

    return areas
      .filter((area) => !filters.areaId || area.id === filters.areaId)
      .map((area) => ({
        ...area,
        branches: area.branches.filter((branch) => {
          if (filters.branchFilterId) return branch.id === filters.branchFilterId;
          if (!hasNarrowFilter) return true;
          return branchIdsWithMatches.has(branch.id);
        }),
      }))
      .filter((area) => area.branches.length > 0);
  }, [areas, filters.areaId, filters.branchFilterId, filteredEmployees, hasNarrowFilter]);

  const branchCount = visibleAreas.reduce((sum, area) => sum + area.branches.length, 0);

  const allBranches = useMemo(() => areas.flatMap((area) => area.branches), [areas]);
  const drawerBranch =
    drawerBranchId === null ? null : allBranches.find((branch) => branch.id === drawerBranchId) ?? null;
  const drawerEmployees = drawerBranch
    ? employeesForBranch(filteredEmployees, drawerBranch.id)
    : [];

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
            Pantau progres per area dan cabang. Klik card cabang untuk melihat BM dan staff.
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
          <MonitoringFilters
            areas={areas}
            filters={filters}
            isBm={isBm}
            onChange={updateFilters}
            onReset={resetFilters}
          />

          <MonitoringSummary
            employees={filteredEmployees}
            areas={visibleAreas}
            branchCount={branchCount}
          />

          {filteredEmployees.length === 0 && (
            <div className="g-card" style={{ padding: 18, fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
              Tidak ada pegawai yang cocok dengan filter. Coba ubah area/cabang/status atau reset filter.
            </div>
          )}

          {visibleAreas.length === 0 ? (
            <div className="g-card" style={{ padding: 18, fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
              Tidak ada area/cabang dalam cakupan filter ini.
            </div>
          ) : (
            visibleAreas.map((area) => {
              const branchIds = new Set(area.branches.map((branch) => branch.id));
              const areaEmployees = filteredEmployees.filter(
                (employee) =>
                  employee.branch_id !== null && branchIds.has(employee.branch_id)
              );
              return (
                <AreaCard
                  key={area.id}
                  area={area}
                  branches={area.branches}
                  employees={areaEmployees}
                  onOpenBranch={openBranch}
                />
              );
            })
          )}
        </>
      )}

      {drawerBranch && (
        <BranchDrawer
          branch={drawerBranch}
          employees={drawerEmployees}
          onClose={closeBranch}
          onOpenEmployee={(employeeId) => navigate(`/manajemen/rekap?employee=${employeeId}`)}
        />
      )}
    </div>
  );
};
