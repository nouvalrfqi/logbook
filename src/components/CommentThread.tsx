import React, { useState } from 'react';
import { Send, MessageSquare, Pencil } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { commentService } from '../services/commentService';
import { LogbookSection, SupervisoryComment } from '../types/logbook';
import { TANGGAPAN_MAX_LENGTH, formatTanggapanDate, validateTanggapanInput } from '../utils/tanggapan';

interface CommentThreadProps {
  employeeId: number;
  section: LogbookSection;
  recordId: number | null;
  comments: SupervisoryComment[];
  canComment: boolean;
  onCreated: () => void;
  label?: string;
  /** Jika true, thread tertutup dan hanya menampilkan tombol "Label (n)". */
  collapsible?: boolean;
  defaultOpen?: boolean;
}

export const CommentThread: React.FC<CommentThreadProps> = ({
  employeeId,
  section,
  recordId,
  comments,
  canComment,
  onCreated,
  label = 'Komentar Supervisi',
  collapsible = false,
  defaultOpen,
}) => {
  const { currentUser } = useAuth();
  const toast = useToast();
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<boolean>(defaultOpen ?? !collapsible);

  const items = comments.filter(
    (comment) => comment.section === section && (comment.record_id ?? null) === (recordId ?? null)
  );
  const myComment =
    currentUser === null
      ? null
      : [...items].reverse().find((comment) => comment.reviewer_id === currentUser.id) ?? null;

  const startEdit = () => {
    setDraft(myComment?.body ?? '');
    setError(null);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setDraft('');
    setError(null);
  };

  const submit = async () => {
    const validation = validateTanggapanInput(draft);
    if (!validation.ok) {
      setError(validation.message || 'Komentar tidak valid.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await commentService.create({ employeeId, section, recordId, body: draft.trim() });
      toast.success(editing ? 'Komentar diperbarui.' : 'Komentar tersimpan.');
      setDraft('');
      setEditing(false);
      onCreated();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal mengirim komentar.';
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  if (collapsible && !open) {
    return (
      <button
        type="button"
        className="g-btn g-btn-outlined"
        style={{ height: 28, padding: '0 10px', fontSize: 12, width: 'fit-content' }}
        onClick={() => setOpen(true)}
      >
        <MessageSquare size={13} /> {label} ({items.length})
      </button>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
          <MessageSquare size={13} /> {label} ({items.length})
        </div>
        {collapsible && (
          <button
            type="button"
            className="g-btn g-btn-normal"
            style={{ height: 24, padding: '0 8px', fontSize: 11 }}
            onClick={() => setOpen(false)}
          >
            Tutup
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div style={{ fontSize: 12.5, color: 'var(--g-color-text-secondary)' }}>Belum ada komentar.</div>
      ) : (
        items.map((comment) => {
          const mine = currentUser !== null && comment.reviewer_id === currentUser.id;
          return (
            <div
              key={comment.id}
              style={{ padding: '8px 10px', borderRadius: 8, background: 'var(--g-color-base-generic)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 12.5 }}>{comment.body}</div>
                {mine && canComment && !editing && (
                  <button
                    type="button"
                    className="g-btn g-btn-outlined"
                    style={{ height: 24, padding: '0 8px', fontSize: 11, flexShrink: 0 }}
                    onClick={startEdit}
                  >
                    <Pencil size={11} /> Edit
                  </button>
                )}
              </div>
              <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)', marginTop: 2 }}>
                {comment.reviewer_name || `User #${comment.reviewer_id}`}
                {comment.reviewer_role ? ` • ${comment.reviewer_role}` : ''} •{' '}
                {formatTanggapanDate(comment.created_at)}
                {comment.edited ? ' • diedit' : ''}
              </div>
            </div>
          );
        })
      )}

      {canComment && (!myComment || editing) && (
        <>
          <textarea
            className="g-input"
            rows={2}
            maxLength={TANGGAPAN_MAX_LENGTH}
            placeholder={editing ? 'Ubah komentar Anda...' : 'Tulis komentar supervisi...'}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            style={{ resize: 'vertical', minHeight: 56 }}
          />
          {error && <div style={{ fontSize: 12, color: 'var(--g-color-base-danger)' }}>{error}</div>}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--g-color-text-secondary)' }}>
              {draft.length}/{TANGGAPAN_MAX_LENGTH} • satu komentar per reviewer, dapat diedit
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              {editing && (
                <button type="button" className="g-btn g-btn-normal" style={{ height: 30 }} onClick={cancelEdit}>
                  Batal
                </button>
              )}
              <button type="button" className="g-btn g-btn-primary" style={{ height: 30 }} onClick={() => void submit()} disabled={busy}>
                <Send size={13} /> {busy ? 'Menyimpan…' : editing ? 'Simpan' : 'Kirim'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
