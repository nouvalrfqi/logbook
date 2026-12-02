import React from 'react';
import {
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LoginView } from '../components/LoginView';
import { AppShell } from '../components/AppShell';
import { DashboardPage } from '../pages/DashboardPage';
import { ProfilePage } from '../pages/ProfilePage';
import { KekuatanPage } from '../pages/KekuatanPage';
import {
  DominanActivityPage,
  MyHopePage,
  PlanRiilPage,
  TargetPersonalPage,
} from '../pages/SelfDevPages';
import { RencanaKerjaPage } from '../pages/RencanaKerjaPage';
import { ProspekPage } from '../pages/ProspekPage';
import { MonitoringPage } from '../pages/MonitoringPage';
import { BranchOverviewPage } from '../pages/BranchOverviewPage';
import { AdminUsersPage } from '../pages/AdminUsersPage';
import { OrgManagementPage } from '../pages/OrgManagementPage';
import { RekapLaporanPage } from '../pages/RekapLaporanPage';
import { PROSPEK_META } from '../data/prospek';
import { ProspekKategori, Role } from '../types/logbook';
import { pageToPath } from './paths';
import { RequireReviewFlow } from './RequireReviewFlow';

const FullScreenLoader: React.FC = () => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--g-color-text-secondary)',
      fontSize: 14,
    }}
  >
    Memuat…
  </div>
);

const NotFound: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="g-card" style={{ padding: 28, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Halaman tidak ditemukan</h2>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
        Alamat yang Anda buka tidak tersedia.
      </p>
      <div>
        <button type="button" className="g-btn g-btn-primary" onClick={() => navigate('/ringkasan')}>
          Kembali ke Ringkasan
        </button>
      </div>
    </div>
  );
};

const LoginRoute: React.FC = () => {
  const { currentUser, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <FullScreenLoader />;
  if (currentUser) {
    const from =
      (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/ringkasan';
    return <Navigate to={from} replace />;
  }
  return <LoginView />;
};

const ProtectedLayout: React.FC = () => {
  const { currentUser, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <FullScreenLoader />;
  if (!currentUser) return <Navigate to="/login" replace state={{ from: location }} />;
  return <AppShell />;
};

const RequireRole: React.FC<{ roles: Role[]; children: React.ReactNode }> = ({ roles, children }) => {
  const { currentUser } = useAuth();
  if (!currentUser || !roles.includes(currentUser.role)) {
    return <Navigate to="/ringkasan" replace />;
  }
  return <>{children}</>;
};

const DashboardRoute: React.FC = () => {
  const navigate = useNavigate();
  return <DashboardPage onNavigate={(page) => navigate(pageToPath(page))} />;
};

const MonitoringRoute: React.FC = () => <MonitoringPage />;

const KEKUATAN_KATEGORI: Record<string, 'HATI' | 'PIKIRAN' | 'FISIK'> = {
  hati: 'HATI',
  pikiran: 'PIKIRAN',
  fisik: 'FISIK',
};

const KekuatanRoute: React.FC = () => {
  const params = useParams();
  const kategori = KEKUATAN_KATEGORI[params.kategori ?? ''];
  if (!kategori) return <NotFound />;
  return <KekuatanPage kategori={kategori} />;
};

const ProspekRoute: React.FC = () => {
  const params = useParams();
  const kategori = params.kategori ?? '';
  if (!(kategori in PROSPEK_META)) return <NotFound />;
  return <ProspekPage key={kategori} kategori={kategori as ProspekKategori} />;
};

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/login" element={<LoginRoute />} />

    <Route element={<ProtectedLayout />}>
      <Route index element={<Navigate to="/ringkasan" replace />} />
      <Route path="ringkasan" element={<DashboardRoute />} />
      <Route path="profil" element={<ProfilePage />} />

      <Route path="logbook" element={<Outlet />}>
        <Route
          path="kekuatan/:kategori"
          element={
            <RequireRole roles={['STAFF', 'BM']}>
              <KekuatanRoute />
            </RequireRole>
          }
        />
        <Route
          path="my-hope"
          element={
            <RequireRole roles={['STAFF', 'BM']}>
              <MyHopePage />
            </RequireRole>
          }
        />
        <Route
          path="dominan-activity"
          element={
            <RequireRole roles={['STAFF', 'BM']}>
              <DominanActivityPage />
            </RequireRole>
          }
        />
        <Route
          path="target-personal"
          element={
            <RequireRole roles={['STAFF', 'BM']}>
              <TargetPersonalPage />
            </RequireRole>
          }
        />
        <Route
          path="plan-riil"
          element={
            <RequireRole roles={['STAFF', 'BM']}>
              <PlanRiilPage />
            </RequireRole>
          }
        />
        <Route
          path="rencana-kerja"
          element={
            <RequireRole roles={['STAFF', 'BM']}>
              <RencanaKerjaPage />
            </RequireRole>
          }
        />
        <Route
          path="prospek/:kategori"
          element={
            <RequireRole roles={['STAFF', 'BM']}>
              <ProspekRoute />
            </RequireRole>
          }
        />
      </Route>

      <Route path="manajemen" element={<Outlet />}>
        <Route
          index
          element={
            <RequireRole roles={['BM', 'RCEO']}>
              <MonitoringRoute />
            </RequireRole>
          }
        />
        <Route
          path="cabang/:branchId"
          element={
            <RequireRole roles={['BM', 'RCEO']}>
              <BranchOverviewPage />
            </RequireRole>
          }
        />
        <Route
          path="cabang/:branchId/pegawai/:employeeId"
          element={
            <RequireRole roles={['BM', 'RCEO']}>
              <RequireReviewFlow>
                <RekapLaporanPage />
              </RequireReviewFlow>
            </RequireRole>
          }
        />
        <Route path="rekap" element={<Navigate to="/manajemen" replace />} />
      </Route>

      <Route path="admin" element={<Outlet />}>
        <Route
          path="pengguna"
          element={
            <RequireRole roles={['ADMIN']}>
              <AdminUsersPage />
            </RequireRole>
          }
        />
        <Route
          path="area-cabang"
          element={
            <RequireRole roles={['ADMIN']}>
              <OrgManagementPage />
            </RequireRole>
          }
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
