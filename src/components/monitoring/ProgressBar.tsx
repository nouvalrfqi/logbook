import React from 'react';
import { statusColor } from './monitoringUtils';

export const ProgressBar: React.FC<{ percent: number; height?: number }> = ({ percent, height = 6 }) => (
  <div
    style={{
      height,
      borderRadius: height / 2,
      background: 'var(--g-color-base-generic)',
      overflow: 'hidden',
      width: '100%',
    }}
  >
    <div
      style={{
        width: `${Math.max(0, Math.min(100, percent))}%`,
        height: '100%',
        background: statusColor(percent),
        transition: 'width 0.2s ease',
      }}
    />
  </div>
);
