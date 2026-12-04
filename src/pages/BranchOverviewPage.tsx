import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ShieldAlert, RefreshCw, ArrowLeft, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { monitoringService } from '../services/monitoringService';
import { MonitoringArea, MonitoringTarget } from '../types/logbook';
import { Breadcrumbs } from '../components/monitoring/Breadcrumbs';
import { CompletenessNumber } from '../components/monitoring/CompletenessNumber';
import { BranchEmployeeTable } from '../components/monitoring/BranchEmployeeTable';
import { BranchCommentCard } from '../components/branch/BranchCommentCard';
import { BranchCommentEditor } from '../components/branch/BranchCommentEditor';
import {
  MonitorRoleFilter,
  MonitorStatus,
  aggregateEmployees,
  employeesForBranch,
  filterEmployees,
  managerNames,
  staffCount,
} from '../components/monitoring/monitoringUtils';
import { setReviewFlow } from '../router/reviewFlow';

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 11,
  fontWeight: 600,
  marginBottom: 4,
  color: 'var(--g-color-text-secondary)',
};

export const BranchOverviewPage: React.FC = () => {
  const { currentUser } = useAuth();
  const { db, refresh } = useDatabase();
  const navigate = useNavigate();
  const { branchId: branchIdParam } = useParams();
  const branchId = Number(branchIdParam) || null;

  const [employees, setEmployees] = useState<MonitoringTarget[]>([]);
  const [areas, setAreas] = useState<MonitoringArea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [role, setRole] = useState<MonitorRoleFilter>('ALL');
  const [status, setStatus] = useState<MonitorStatus>('all');

  const isBm = currentUser?.role === 'BM';
  const isRceo = currentUser?.role === 'RCEO';
  const canReview = currentUser?.role === 'BM' || currentUser?.role === 'RCEO';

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
      setError(err instanceof Error ? err.message : 'Gagal memuat data cabang.');
    } finally {
      setLoading(false);
    }
  }, [canReview]);

  useEffect(() => {
    void load();
  }, [load]);

  const branch = useMemo(
    () => (branchId === null ? null : areas.flatMap((area) => area.branches).find((item) => item.id === branchId) ?? null),
    [areas, branchId]
  );

  const branchEmployees = useMemo(
    () => (branch ? employeesForBranch(employees, branch.id) : []),
    [employees, branch]
  );

  const branchComments = useMemo(
    () =>
      branch === null
        ? []
        : db.branchComments.filter((comment) => comment.branch_id === branch.id),
    [db.branchComments, branch]
  );

  const stats = aggregateEmployees(branchEmployees);

  const filtered = useMemo(() => {
    if (!branch) return [];
    return filterEmployees(
      branchEmployees,
      {
        areaId: null,
        branchFilterId: branch.id,
        role: isBm ? 'ALL' : role,
        status,
        query,
      },
      areas
    );
  }, [branch, branchEmployees, areas, isBm, role, status, query]);

  if (!currentUser || !canReview) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <ShieldAlert size={20} style={{ color: 'var(--g-color-base-danger)' }} />
        <span>Akses ditolak. Halaman ini untuk Branch Manager dan RCEO.</span>
      </div>
    );
  }

  if (loading) {
    return <div style={{ fontSize: 13, color: 'var(--g-color-text-secondary)' }}>Memuat…</div>;
  }

  if (!branch) {
    return (
      <div className="g-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Cabang tidak ditemukan dalam cakupan Anda.</div>
        <div>
          <button type="button" className="g-btn g-btn-outlined" onClick={() => navigate('/manajemen')}>
            <ArrowLeft size={14} /> Kembali ke Monitoring
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Breadcrumbs
        items={[
          { label: 'Monitoring', to: '/manajemen' },
          { label: `Area : ${branch.area_name}` },
          { label: `Cabang : ${branch.name}` },
        ]}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Cabang : {branch.name}</h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            Area : {branch.area_name} · BM : {managerNames(branch)}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="g-btn g-btn-outlined"
            onClick={() => navigate('/manajemen')}
          >
            <ArrowLeft size={14} /> Kembali
          </button>
          <button type="button" className="g-btn g-btn-outlined" onClick={() => void load()}>
            <RefreshCw size={14} /> Muat Ulang
          </button>
        </div>
      </div>

      {error && <div style={{ fontSize: 12.5, color: 'var(--g-color-base-danger)' }}>{error}</div>}

      {isRceo ? (
        <BranchCommentEditor
          branchId={branch.id}
          branchName={branch.name}
          comments={branchComments}
          onSaved={refresh}
        />
      ) : (
        <BranchCommentCard
          comments={branchComments}
          branchName={branch.name}
          showEmpty
        />
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 10,
        }}
      >
        <div className="g-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{staffCount(branchEmployees)}</div>
          <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>Staff</div>
        </div>
        <div className="g-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{branchEmployees.length}</div>
          <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>Pegawai</div>
        </div>
        <div className="g-card" style={{ padding: 12 }}>
          <CompletenessNumber percent={stats.avg} size={20} />
          <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>Rata-rata</div>
        </div>
        <div className="g-card" style={{ padding: 12 }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: stats.attention > 0 ? 'var(--g-color-base-danger)' : 'var(--g-color-text-primary)',
            }}
          >
            {stats.attention}
          </div>
          <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>Perlu perhatian</div>
        </div>
      </div>

      <div
        className="g-card"
        style={{ padding: 12, display: 'flex', gap: 10, alignItems: 'flex-end', flexWrap: 'wrap' }}
      >
        <div style={{ flex: '2 1 220px' }}>
          <label style={labelStyle}>Cari</label>
          <div style={{ position: 'relative' }}>
            <Search
              size={14}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--g-color-text-hint)',
              }}
            />
            <input
              className="g-input"
              aria-label="Cari pegawai"
              style={{ paddingLeft: 30 }}
              placeholder="Cari nama / NIP..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
        {!isBm && (
          <div style={{ flex: '1 1 150px' }}>
            <label style={labelStyle}>Role</label>
            <select
              className="g-select"
              aria-label="Filter role"
              value={role}
              onChange={(event) => setRole(event.target.value as MonitorRoleFilter)}
            >
              <option value="ALL">Semua Role</option>
              <option value="STAFF">Staff</option>
              <option value="BM">BM</option>
            </select>
          </div>
        )}
        <div style={{ flex: '1 1 170px' }}>
          <label style={labelStyle}>Status</label>
          <select
            className="g-select"
            aria-label="Filter status"
            value={status}
            onChange={(event) => setStatus(event.target.value as MonitorStatus)}
          >
            <option value="all">Semua Status</option>
            <option value="attention">Perlu perhatian (&lt;50%)</option>
            <option value="complete">Lengkap (&ge;80%)</option>
          </select>
        </div>
        <button
          type="button"
          className="g-btn g-btn-outlined"
          style={{ height: 34, fontSize: 12 }}
          onClick={() => {
            setQuery('');
            setRole('ALL');
            setStatus('all');
          }}
        >
          Reset
        </button>
      </div>

      <BranchEmployeeTable
        employees={filtered}
        onOpenEmployee={(employeeId) => {
          setReviewFlow(branch.id, employeeId);
          navigate(`/manajemen/cabang/${branch.id}/pegawai/${employeeId}`);
        }}
      />
    </div>
  );
};
