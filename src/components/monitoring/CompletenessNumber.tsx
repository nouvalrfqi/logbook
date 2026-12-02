import React from 'react';
import { statusColor } from './monitoringUtils';

interface Props {
  percent: number;
  size?: number;
  muted?: boolean;
}

export const CompletenessNumber: React.FC<Props> = ({ percent, size = 15, muted = false }) => (
  <span
    style={{
      fontSize: size,
      fontWeight: 700,
      color: muted ? 'var(--g-color-text-secondary)' : statusColor(percent),
      lineHeight: 1.1,
      whiteSpace: 'nowrap',
    }}
  >
    {percent}%
  </span>
);
