import React from 'react';

export interface RecapNavItem {
  id: string;
  label: string;
  count: number;
}

export const RecapSectionNav: React.FC<{ items: RecapNavItem[] }> = ({ items }) => (
  <nav
    aria-label="Navigasi section rekap"
    style={{
      position: 'sticky',
      top: 0,
      zIndex: 20,
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
      padding: '8px 0',
      background: 'var(--g-color-base-canvas)',
      borderBottom: '1px solid var(--g-color-line-generic)',
    }}
  >
    {items.map((item) => (
      <button
        key={item.id}
        type="button"
        className="g-btn g-btn-normal"
        style={{ height: 30, padding: '0 10px', fontSize: 12, flexShrink: 0, gap: 6 }}
        onClick={() => {
          const element = document.getElementById(item.id);
          if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      >
        <span>{item.label}</span>
        <span className="g-badge g-badge-brand">{item.count}</span>
      </button>
    ))}
  </nav>
);
