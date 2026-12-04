import React from 'react';
import {
  Heart,
  Flame,
  Target,
  CalendarRange,
  Users,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Building2,
  Network,
  ClipboardCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { NavPageId } from '../components/Sidebar';
import { BranchCommentCard } from '../components/branch/BranchCommentCard';
import { PROSPEK_META } from '../data/prospek';
import { ProspekKategori } from '../types/logbook';
import { ROLE_DESCRIPTIONS } from '../utils/roles';

interface DashboardProps {
  onNavigate: (p: NavPageId) => void;
}

const matrixRoles = ['STAFF', 'BM', 'RCEO', 'ADMIN'] as const;

export const DashboardPage: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { db } = useDatabase();

  if (!currentUser) return null;

  const isAdmin = currentUser.role === 'ADMIN';
  const isRceo = currentUser.role === 'RCEO';
  const branchComments =
    currentUser.branch_id === null || currentUser.branch_id === undefined
      ? []
      : db.branchComments.filter((comment) => comment.branch_id === currentUser.branch_id);

  const scope = (employeeId: number) => isAdmin || isRceo || employeeId === currentUser.id;

  const myRealisasi = db.kekuatanRealisasi.filter((r) => scope(r.employee_id));
  const myDominan = db.dominantActivities.filter((d) => scope(d.employee_id));
  const myTargets = db.personalTargets.filter((t) => scope(t.employee_id));
  const myRencana = db.rencanaKerjaTahunan.filter((r) => scope(r.employee_id));
  const myProspek = db.prospekItems.filter((p) => scope(p.employee_id));
  const monitoredUsers = db.users.filter((u) => u.role === 'STAFF' || u.role === 'BM');

  const stats = isAdmin
    ? [
        { label: 'Total Pengguna', value: db.users.length, sub: 'Semua role', icon: <Users size={18} />, page: 'admin-users' as NavPageId },
        { label: 'Area', value: db.areas.length, sub: 'Kabupaten/Kota', icon: <Network size={18} />, page: 'org-management' as NavPageId },
        { label: 'Cabang', value: db.branches.length, sub: 'KC / KCP', icon: <Building2 size={18} />, page: 'org-management' as NavPageId },
        { label: 'Pengguna Aktif', value: db.users.filter((u) => u.active).length, sub: 'Dapat login', icon: <ShieldCheck size={18} />, page: 'admin-users' as NavPageId },
      ]
    : isRceo
      ? [
          { label: 'Pegawai Terpantau', value: monitoredUsers.length, sub: 'Staff & BM', icon: <Users size={18} />, page: 'monitoring' as NavPageId },
          { label: 'Area', value: db.areas.length, sub: 'Wilayah', icon: <Network size={18} />, page: 'monitoring' as NavPageId },
          { label: 'Cabang', value: db.branches.length, sub: 'KC / KCP', icon: <Building2 size={18} />, page: 'monitoring' as NavPageId },
          { label: 'Realisasi Kekuatan', value: myRealisasi.length, sub: 'Seluruh cabang', icon: <Heart size={18} />, page: 'rekap-laporan' as NavPageId },
        ]
      : [
          { label: 'Realisasi Kekuatan', value: myRealisasi.length, sub: 'Hati, Pikiran & Fisik', icon: <Heart size={18} />, page: 'kekuatan-hati' as NavPageId },
          { label: 'Dominan Activity', value: myDominan.length, sub: 'Aktivitas per 3 bulan', icon: <Flame size={18} />, page: 'dominan-activity' as NavPageId },
          { label: 'Target Personal', value: myTargets.length, sub: '1 Bln s.d. 1 Tahun', icon: <Target size={18} />, page: 'target-personal' as NavPageId },
          { label: 'Program Kerja', value: myRencana.length, sub: 'Rencana Kerja Tahunan', icon: <CalendarRange size={18} />, page: 'rencana-kerja' as NavPageId },
          { label: 'Pipeline Prospek', value: myProspek.length, sub: '9 Kategori Daftar', icon: <Users size={18} />, page: 'prospek-perorangan' as NavPageId },
        ];

  const prospekCounts = (Object.keys(PROSPEK_META) as ProspekKategori[]).map((k) => ({
    key: k,
    label: PROSPEK_META[k].label,
    count: myProspek.filter((p) => p.kategori === k).length,
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        className="g-card"
        style={{
          padding: 22,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          background:
            'linear-gradient(135deg, var(--g-color-base-selection) 0%, var(--g-color-base-background) 70%)',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span className="g-badge g-badge-brand">
              <ShieldCheck size={13} />
              {currentUser.roleLabel}
            </span>
            <span className="g-badge g-badge-normal">
              {currentUser.branch_name || currentUser.area_name || 'Regional'}
            </span>
          </div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Assalamu&apos;alaikum, {currentUser.nama}
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--g-color-text-secondary)' }}>
            {currentUser.jabatan} • NIP {currentUser.nip} — &ldquo;{currentUser.semboyan_cabang}&rdquo;
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            flexWrap: 'wrap',
            gap: 8,
            marginLeft: 'auto',
          }}
        >
          {!isAdmin && !isRceo && (
            <button type="button" className="g-btn g-btn-primary" onClick={() => onNavigate('plan-riil')}>
              <Sparkles size={15} />
              <span>Catat Plan &amp; Riil Hari Ini</span>
            </button>
          )}
          {(isRceo || currentUser.role === 'BM') && (
            <button type="button" className="g-btn g-btn-primary" onClick={() => onNavigate('monitoring')}>
              <ClipboardCheck size={15} />
              <span>Buka Monitoring</span>
            </button>
          )}
        </div>
      </div>

      {!isAdmin && !isRceo && branchComments.length > 0 && (
        <BranchCommentCard
          comments={branchComments}
          branchName={currentUser.branch_name}
        />
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14 }}>
        {stats.map((s) => (
          <div
            key={s.label}
            className="g-card"
            onClick={() => onNavigate(s.page)}
            style={{
              padding: 16,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              transition: 'border-color 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--g-color-text-secondary)' }}>
                {s.label}
              </span>
              <span style={{ color: 'var(--g-color-text-brand)' }}>{s.icon}</span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>{s.value}</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 12,
                color: 'var(--g-color-text-secondary)',
              }}
            >
              <span>{s.sub}</span>
              <ArrowRight size={13} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
        {!isAdmin && (
          <div className="g-card" style={{ padding: 18 }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 600 }}>
              {isRceo ? 'Ringkasan 9 Daftar Prospek (Seluruh Cabang)' : 'Ringkasan 9 Daftar Prospek Anda'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {prospekCounts.map((pc) => (
                <div
                  key={pc.key}
                  className="g-card"
                  style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 2 }}
                >
                  <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--g-color-text-brand)' }}>
                    {pc.count}
                  </span>
                  <span
                    style={{
                      fontSize: 11.5,
                      color: 'var(--g-color-text-secondary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {pc.label.replace('Daftar ', '')}
                  </span>
                </div>
              ))}
            </div>
            {isRceo && (
              <div style={{ marginTop: 12, fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>
                {monitoredUsers.length} pegawai (Staff & BM) dipantau di {db.branches.length} cabang.
              </div>
            )}
          </div>
        )}

        <div className="g-card" style={{ padding: 18 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 600 }}>Role &amp; Hak Akses</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
            {matrixRoles.map((role) => (
              <div
                key={role}
                style={{
                  padding: 10,
                  borderRadius: 8,
                  background:
                    currentUser.role === role
                      ? 'var(--g-color-base-selection)'
                      : 'var(--g-color-base-generic)',
                }}
              >
                <strong>{role}:</strong> {ROLE_DESCRIPTIONS[role]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
