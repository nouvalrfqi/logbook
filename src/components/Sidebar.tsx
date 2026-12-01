import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Heart,
  Brain,
  Activity,
  Sparkles,
  Flame,
  Target,
  CalendarDays,
  CalendarRange,
  Users,
  Building2,
  Landmark,
  Briefcase,
  Home,
  Factory,
  Store,
  GraduationCap,
  Shield,
  ClipboardCheck,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  Search,
  Sun,
  Moon,
  Contrast,
  Palette,
  BookOpen,
  UserCog,
  Network,
  FileBarChart,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { GravityTheme, Role } from '../types/logbook';

export type NavPageId =
  | 'dashboard'
  | 'profil'
  | 'kekuatan-hati'
  | 'kekuatan-pikiran'
  | 'kekuatan-fisik'
  | 'my-hope'
  | 'dominan-activity'
  | 'target-personal'
  | 'plan-riil'
  | 'rencana-kerja'
  | 'prospek-perorangan'
  | 'prospek-gedung'
  | 'prospek-instansi'
  | 'prospek-koperasi'
  | 'prospek-masjid'
  | 'prospek-perumahan'
  | 'prospek-perusahaan'
  | 'prospek-pusat_bisnis'
  | 'prospek-sekolah'
  | 'monitoring'
  | 'rekap-laporan'
  | 'admin-users'
  | 'org-management';

interface NavItem {
  id: NavPageId;
  label: string;
  icon: React.ReactNode;
  roles: Role[];
}

interface NavGroup {
  key: string;
  title: string;
  roles: Role[];
  items: NavItem[];
}

const LOGIN_ROLES: Role[] = ['STAFF', 'BM'];
const REVIEW_ROLES: Role[] = ['BM', 'RCEO'];
const ADMIN_ROLES: Role[] = ['ADMIN'];
const ALL_ROLES: Role[] = ['STAFF', 'BM', 'RCEO', 'ADMIN'];

export const NAV_GROUPS: NavGroup[] = [
  {
    key: 'utama',
    title: 'Utama',
    roles: ALL_ROLES,
    items: [
      { id: 'dashboard', label: 'Dashboard Ringkasan', icon: <LayoutDashboard size={17} />, roles: ALL_ROLES },
      { id: 'profil', label: 'Identitas Pegawai', icon: <UserCog size={17} />, roles: ALL_ROLES },
    ],
  },
  {
    key: 'pengembangan',
    title: 'Pengembangan Diri',
    roles: LOGIN_ROLES,
    items: [
      { id: 'kekuatan-hati', label: 'Kekuatan Hati', icon: <Heart size={17} />, roles: LOGIN_ROLES },
      { id: 'kekuatan-pikiran', label: 'Kekuatan Pikiran', icon: <Brain size={17} />, roles: LOGIN_ROLES },
      { id: 'kekuatan-fisik', label: 'Kekuatan Fisik', icon: <Activity size={17} />, roles: LOGIN_ROLES },
      { id: 'my-hope', label: 'My Hope (Inspiration)', icon: <Sparkles size={17} />, roles: LOGIN_ROLES },
    ],
  },
  {
    key: 'rencana',
    title: 'Rencana & Aktivitas',
    roles: LOGIN_ROLES,
    items: [
      { id: 'dominan-activity', label: 'Dominan Activity', icon: <Flame size={17} />, roles: LOGIN_ROLES },
      { id: 'target-personal', label: 'Target 1 Bln - 1 Thn', icon: <Target size={17} />, roles: LOGIN_ROLES },
      { id: 'plan-riil', label: 'Plan & Riil / Konseling', icon: <CalendarDays size={17} />, roles: LOGIN_ROLES },
      { id: 'rencana-kerja', label: 'Rencana Kerja Tahunan', icon: <CalendarRange size={17} />, roles: LOGIN_ROLES },
    ],
  },
  {
    key: 'prospek',
    title: 'Pipeline Prospek (9 Daftar)',
    roles: LOGIN_ROLES,
    items: [
      { id: 'prospek-perorangan', label: 'Daftar Perorangan', icon: <Users size={17} />, roles: LOGIN_ROLES },
      { id: 'prospek-gedung', label: 'Daftar Gedung', icon: <Building2 size={17} />, roles: LOGIN_ROLES },
      { id: 'prospek-instansi', label: 'Daftar Instansi', icon: <Landmark size={17} />, roles: LOGIN_ROLES },
      { id: 'prospek-koperasi', label: 'Daftar Koperasi', icon: <Briefcase size={17} />, roles: LOGIN_ROLES },
      { id: 'prospek-masjid', label: 'Daftar Masjid', icon: <BookOpen size={17} />, roles: LOGIN_ROLES },
      { id: 'prospek-perumahan', label: 'Daftar Perumahan', icon: <Home size={17} />, roles: LOGIN_ROLES },
      { id: 'prospek-perusahaan', label: 'Daftar Perusahaan', icon: <Factory size={17} />, roles: LOGIN_ROLES },
      { id: 'prospek-pusat_bisnis', label: 'Daftar Pusat Bisnis', icon: <Store size={17} />, roles: LOGIN_ROLES },
      { id: 'prospek-sekolah', label: 'Daftar Sekolah', icon: <GraduationCap size={17} />, roles: LOGIN_ROLES },
    ],
  },
  {
    key: 'supervisi',
    title: 'Monitoring & Supervisi',
    roles: REVIEW_ROLES,
    items: [
      { id: 'monitoring', label: 'Monitoring Pegawai', icon: <ClipboardCheck size={17} />, roles: REVIEW_ROLES },
      { id: 'rekap-laporan', label: 'Rekap & Komentar', icon: <FileBarChart size={17} />, roles: REVIEW_ROLES },
    ],
  },
  {
    key: 'admin',
    title: 'Administrasi',
    roles: ADMIN_ROLES,
    items: [
      { id: 'admin-users', label: 'Manajemen Pengguna', icon: <Shield size={17} />, roles: ADMIN_ROLES },
      { id: 'org-management', label: 'Area & Cabang', icon: <Network size={17} />, roles: ADMIN_ROLES },
    ],
  },
];

interface SidebarProps {
  activePage: NavPageId;
  onSelectPage: (page: NavPageId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const THEMES: { id: GravityTheme; label: string; icon: React.ReactNode }[] = [
  { id: 'light', label: 'Light', icon: <Sun size={13} /> },
  { id: 'dark', label: 'Dark', icon: <Moon size={13} /> },
  { id: 'light-hc', label: 'L-HC', icon: <Contrast size={13} /> },
  { id: 'dark-hc', label: 'D-HC', icon: <Contrast size={13} /> },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const { currentUser, logout } = useAuth();
  const { theme, setTheme, accent, setAccent } = useTheme();
  const [menuQuery, setMenuQuery] = useState('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    utama: true,
    pengembangan: true,
    rencana: true,
    prospek: false,
    supervisi: true,
    admin: true,
  });

  const role = currentUser?.role;

  const filteredGroups = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();
    return NAV_GROUPS.filter((group) => role && group.roles.includes(role))
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) => role && item.roles.includes(role) && (!q || item.label.toLowerCase().includes(q))
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [menuQuery, role]);

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sidebarWidth = collapsed ? 68 : 268;

  const content = (
    <aside
      style={{
        width: sidebarWidth,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--g-color-base-background)',
        borderRight: '1px solid var(--g-color-line-generic)',
        transition: 'width 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          height: 56,
          padding: collapsed ? '0 12px' : '0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          borderBottom: '1px solid var(--g-color-line-generic)',
          flexShrink: 0,
        }}
      >
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: 'var(--g-color-base-brand)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <BookOpen size={16} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13.5,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                Log Book
              </div>
              <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>
                Region 1 • PostgreSQL
              </div>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className="g-btn g-btn-normal"
          style={{ width: 32, height: 32, padding: 0 }}
          title={collapsed ? 'Perluas Menu' : 'Perkecil Menu'}
        >
          {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      {!collapsed && (
        <div style={{ padding: '10px 12px 4px', flexShrink: 0 }}>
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
              value={menuQuery}
              onChange={(e) => setMenuQuery(e.target.value)}
              placeholder="Cari menu..."
              style={{ paddingLeft: 30, height: 32, fontSize: 12.5 }}
            />
          </div>
        </div>
      )}

      <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 8px 16px' }}>
        {filteredGroups.map((group) => {
          const isOpen = menuQuery.trim().length > 0 || openGroups[group.key] !== false;
          return (
            <div key={group.key} style={{ marginBottom: 8 }}>
              {!collapsed && (
                <button
                  type="button"
                  onClick={() => toggleGroup(group.key)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 10px',
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--g-color-text-secondary)',
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                  }}
                >
                  <span>{group.title}</span>
                  {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
              )}

              {(collapsed || isOpen) && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {group.items.map((item) => {
                    const isActive = activePage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectPage(item.id);
                          onCloseMobile();
                        }}
                        title={collapsed ? item.label : undefined}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: collapsed ? 'center' : 'flex-start',
                          gap: 10,
                          height: 36,
                          padding: collapsed ? '0' : '0 10px',
                          borderRadius: 8,
                          border: 'none',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          fontSize: 13,
                          fontWeight: isActive ? 600 : 500,
                          background: isActive ? 'var(--g-color-base-selection)' : 'transparent',
                          color: isActive
                            ? 'var(--g-color-text-brand)'
                            : 'var(--g-color-text-complementary)',
                          transition: 'background 0.12s ease, color 0.12s ease',
                        }}
                      >
                        <span style={{ display: 'flex', flexShrink: 0 }}>{item.icon}</span>
                        {!collapsed && (
                          <span
                            style={{
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {item.label}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div
        style={{
          padding: collapsed ? '10px 8px' : '12px',
          borderTop: '1px solid var(--g-color-line-generic)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          flexShrink: 0,
        }}
      >
        {!collapsed && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--g-color-text-secondary)' }}>
                Gravity Theme
              </span>
              <button
                type="button"
                onClick={() => setAccent(accent === 'bsi' ? 'gravity' : 'bsi')}
                className="g-btn g-btn-normal"
                style={{ height: 22, padding: '0 8px', fontSize: 11 }}
              >
                <Palette size={11} />
                <span>{accent === 'bsi' ? 'BSI' : 'Gravity'}</span>
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`g-btn ${theme === t.id ? 'g-btn-primary' : 'g-btn-normal'}`}
                  style={{ height: 26, padding: 0, fontSize: 11 }}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
            gap: 8,
            paddingTop: collapsed ? 0 : 6,
          }}
        >
          {!collapsed && currentUser && (
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {currentUser.nama}
              </div>
              <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>
                {currentUser.roleLabel} • {currentUser.branch_name || currentUser.area_name || 'Regional'}
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={logout}
            className="g-btn g-btn-danger"
            style={{ width: 32, height: 32, padding: 0, flexShrink: 0 }}
            title="Keluar (Logout)"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="desktop-sidebar" style={{ height: '100%', display: 'flex' }}>
        {content}
      </div>

      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex',
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ height: '100%' }}>
            {content}
          </div>
        </div>
      )}
    </>
  );
};
