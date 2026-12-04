import React, { useEffect, useState } from 'react';
import { Megaphone, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { BranchComment } from '../../types/logbook';
import { branchCommentService } from '../../services/branchCommentService';
import { TANGGAPAN_MAX_LENGTH } from '../../utils/tanggapan';

interface Props {
  branchId: number;
  branchName: string;
  comments: BranchComment[];
  onSaved: () => void | Promise<void>;
}

export const BranchCommentEditor: React.FC<Props> = ({
  branchId,
  branchName,
  comments,
  onSaved,
}) => {
  const { currentUser } = useAuth();
  const toast = useToast();
  const own = comments.find((comment) => comment.reviewer_id === currentUser?.id) ?? null;
  const [body, setBody] = useState(own?.body || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setBody(own?.body || '');
  }, [branchId, own?.body]);

  if (!currentUser) return null;

  const handleSave = async () => {
    const trimmed = body.trim();
    if (!trimmed) {
      setError('Catatan tidak boleh kosong.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await branchCommentService.save({ branchId, body: trimmed });
      toast.success(own ? 'Catatan cabang diperbarui.' : 'Catatan cabang tersimpan.');
      await onSaved();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menyimpan catatan cabang.';
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="g-card"
      style={{
        padding: 14,
        borderLeft: '4px solid var(--g-color-base-brand)',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700 }}>
        <Megaphone size={16} />
        Catatan RCEO untuk Cabang {branchName}
      </div>
      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>
        Catatan ini berlaku untuk seluruh STAFF dan BM di cabang ini.
      </p>

      <textarea
        className="g-textarea"
        rows={4}
        maxLength={TANGGAPAN_MAX_LENGTH}
        placeholder="Tulis arahan atau evaluasi general untuk seluruh tim cabang..."
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>
          {body.length}/{TANGGAPAN_MAX_LENGTH} karakter
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {error && <span style={{ fontSize: 12, color: 'var(--g-color-base-danger)' }}>{error}</span>}
          <button
            type="button"
            className="g-btn g-btn-primary"
            disabled={busy || body.trim().length === 0}
            onClick={() => void handleSave()}
          >
            <Save size={15} />
            {busy ? 'Menyimpan…' : own ? 'Perbarui Catatan' : 'Simpan Catatan'}
          </button>
        </div>
      </div>
    </div>
  );
};
