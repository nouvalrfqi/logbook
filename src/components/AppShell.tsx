import React, { useState } from 'react';
import { Menu, ShieldCheck, RefreshCw } from 'lucide-react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { NavPageId, Sidebar } from './Sidebar';
import { pageToPath, pathToPageId } from '../router/paths';

export const AppShell: React.FC = () => {
  const { currentUser } = useAuth();
  const { loading, refresh } = useDatabase();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!currentUser) return null;

  const activePage = pathToPageId(location.pathname);
  const go = (page: NavPageId) => navigate(pageToPath(page));

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <style>{`
        @media (max-width: 768px) {
          .desktop-sidebar { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
          .header-title-text { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>

      <Sidebar
        activePage={activePage}
        onSelectPage={go}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <header
          style={{
            height: 56,
            padding: '0 20px',
            background: 'var(--g-color-base-background)',
            borderBottom: '1px solid var(--g-color-line-generic)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="g-btn g-btn-normal mobile-menu-btn"
              style={{ width: 34, height: 34, padding: 0 }}
              aria-label="Buka Menu"
            >
              <Menu size={18} />
            </button>
            <span
              className="header-title-text"
              style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--g-color-text-secondary)' }}
            >
              BSI Region 1 • Employee Log Book
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={() => void refresh()}
              className="g-btn g-btn-outlined"
              style={{ height: 32, padding: '0 10px', fontSize: 12 }}
              title="Muat ulang data"
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : undefined} />
              <span>{loading ? 'Memuat…' : 'Muat Ulang'}</span>
            </button>

            <span
              className={`g-badge ${
                currentUser.role === 'ADMIN'
                  ? 'g-badge-danger'
                  : currentUser.role === 'RCEO'
                    ? 'g-badge-warning'
                    : 'g-badge-brand'
              }`}
            >
              <ShieldCheck size={12} />
              {currentUser.roleLabel}
            </span>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>{currentUser.nama}</span>
          </div>
        </header>

        <main style={{ flex: 1, overflowY: 'auto', padding: '22px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
