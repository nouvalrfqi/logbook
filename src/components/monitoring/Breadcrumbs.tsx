import React from 'react';
import { Link } from 'react-router-dom';

export interface Crumb {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: Crumb[] }> = ({ items }) => (
  <nav
    aria-label="Breadcrumb"
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap',
      fontSize: 12,
      color: 'var(--g-color-text-secondary)',
    }}
  >
    {items.map((item, index) => (
      <React.Fragment key={`${item.label}-${index}`}>
        {index > 0 && <span aria-hidden="true">/</span>}
        {item.to ? (
          <Link
            to={item.to}
            style={{ color: 'var(--g-color-text-brand)', textDecoration: 'none' }}
          >
            {item.label}
          </Link>
        ) : (
          <span style={index === items.length - 1 ? { color: 'var(--g-color-text-primary)' } : undefined}>
            {item.label}
          </span>
        )}
      </React.Fragment>
    ))}
  </nav>
);
