import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface RecapNavItem {
  id: string;
  label: string;
  count: number;
}

interface Props {
  items: RecapNavItem[];
  onSelect: (id: string) => void;
  onOpenAll: () => void;
  onCloseAll: () => void;
}

export const RecapSectionNav: React.FC<Props> = ({ items, onSelect, onOpenAll, onCloseAll }) => (
  <nav className="g-card" aria-label="Navigasi section rekap" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
      <span style={{ fontSize: 12, fontWeight: 600 }}>Navigasi Section</span>
      <div style={{ display: 'flex', gap: 6 }}>
        <button type="button" className="g-btn g-btn-normal" style={{ height: 26, padding: '0 8px', fontSize: 11 }} onClick={onOpenAll}>
          Buka Semua
        </button>
        <button type="button" className="g-btn g-btn-normal" style={{ height: 26, padding: '0 8px', fontSize: 11 }} onClick={onCloseAll}>
          Tutup Semua
        </button>
      </div>
    </div>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="g-btn g-btn-outlined"
          aria-label={`Buka section ${item.label}`}
          style={{ height: 30, padding: '0 10px', fontSize: 12, gap: 6 }}
          onClick={() => onSelect(item.id)}
        >
          <ChevronRight size={13} />
          <span>{item.label}</span>
          <span className="g-badge g-badge-brand">{item.count}</span>
        </button>
      ))}
    </div>
  </nav>
);
