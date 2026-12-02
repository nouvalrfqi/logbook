import React from 'react';
import { MessageSquare } from 'lucide-react';

interface Props {
  count: number;
  onClick: () => void;
}

export const CommentCountButton: React.FC<Props> = ({ count, onClick }) => {
  if (count <= 0) {
    return <span style={{ color: 'var(--g-color-text-hint)' }}>—</span>;
  }
  return (
    <button
      type="button"
      className="g-btn g-btn-outlined"
      style={{ height: 26, padding: '0 8px', fontSize: 11 }}
      aria-label={`Komentar (${count})`}
      title="Buka komentar atasan"
      onClick={onClick}
    >
      <MessageSquare size={12} /> {count}
    </button>
  );
};
