import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { CommentThread } from '../CommentThread';
import { SupervisoryComment } from '../../types/logbook';
import { RecapSection } from './RecapSection';
import {
  KATEGORI_LABEL,
  KATEGORI_ORDER,
  commentsFor,
  latestForRole,
  truncate,
  type RecapData,
} from './recapUtils';

interface Props {
  data: RecapData;
  comments: SupervisoryComment[];
  employeeId: number;
  canComment: boolean;
  onChanged: () => void;
  showBmColumn: boolean;
}

const Preview: React.FC<{ comment: SupervisoryComment | null }> = ({ comment }) => {
  if (!comment) return <span style={{ color: 'var(--g-color-text-hint)' }}>Belum ada</span>;
  return (
    <div style={{ maxWidth: 220 }}>
      <div style={{ fontSize: 12.5 }}>{truncate(comment.body, 70)}</div>
      <div style={{ fontSize: 11, color: 'var(--g-color-text-secondary)', marginTop: 2 }}>
        {comment.reviewer_name || 'Pengawas'}
        {comment.edited ? ' • diedit' : ''}
      </div>
    </div>
  );
};

export const RecapKekuatan: React.FC<Props> = ({
  data,
  comments,
  employeeId,
  canComment,
  onChanged,
  showBmColumn,
}) => {
  const [openId, setOpenId] = useState<number | null>(null);
  const total = data.kekuatanRealisasi.length;
  const colSpan = 7 + (showBmColumn ? 1 : 0);

  return (
    <RecapSection
      id="section-kekuatan"
      title="Kekuatan Hati, Pikiran & Fisik"
      subtitle="Realisasi per 3 bulan"
      count={total}
      employeeId={employeeId}
      section="KEKUATAN"
      comments={comments}
      canComment={canComment}
      onChanged={onChanged}
    >
      {total === 0 ? (
        <div className="g-card" style={{ padding: 16, color: 'var(--g-color-text-secondary)', fontSize: 13 }}>
          Belum ada catatan Kekuatan.
        </div>
      ) : (
        KATEGORI_ORDER.map((kategori) => {
          const masterIds = new Set(
            data.kekuatanMaster.filter((m) => m.kategori === kategori).map((m) => m.id)
          );
          const records = data.kekuatanRealisasi
            .filter((record) => masterIds.has(record.master_id))
            .sort((a, b) => a.periode_start.localeCompare(b.periode_start) || a.id - b.id);
          if (records.length === 0) return null;

          return (
            <div key={kategori} className="g-card" style={{ padding: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                {KATEGORI_LABEL[kategori]}
              </div>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Poin</th>
                      <th>Periode</th>
                      <th>Target</th>
                      <th>Realisasi</th>
                      {showBmColumn && <th>Tanggapan BM</th>}
                      <th>Tanggapan RCEO</th>
                      <th>Komentar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((record, index) => {
                      const master = data.kekuatanMaster.find((m) => m.id === record.master_id);
                      const recordComments = commentsFor(comments, 'KEKUATAN', record.id);
                      const bm = latestForRole(recordComments, 'BM');
                      const rceo = latestForRole(recordComments, 'RCEO');
                      return (
                        <React.Fragment key={record.id}>
                          <tr>
                            <td>{index + 1}</td>
                            <td style={{ maxWidth: 260 }}>
                              {master ? `${master.nomor_urut}. ${master.deskripsi}` : `Poin #${record.master_id}`}
                            </td>
                            <td style={{ whiteSpace: 'nowrap' }}>
                              {record.periode_start} s/d {record.periode_finish}
                            </td>
                            <td>{record.target || '-'}</td>
                            <td>{record.realisasi || '-'}</td>
                            {showBmColumn && <td><Preview comment={bm} /></td>}
                            <td><Preview comment={rceo} /></td>
                            <td>
                              <button
                                type="button"
                                className="g-btn g-btn-outlined"
                                style={{ height: 26, padding: '0 8px', fontSize: 11 }}
                                aria-label={`Komentar (${recordComments.length})`}
                                title="Buka/tutup komentar"
                                onClick={() => setOpenId(openId === record.id ? null : record.id)}
                              >
                                <MessageSquare size={12} /> {recordComments.length}
                              </button>
                            </td>
                          </tr>
                          {openId === record.id && (
                            <tr>
                              <td colSpan={colSpan} style={{ background: 'var(--g-color-base-generic)' }}>
                                <CommentThread
                                  employeeId={employeeId}
                                  section="KEKUATAN"
                                  recordId={record.id}
                                  comments={comments}
                                  canComment={canComment}
                                  onCreated={onChanged}
                                  label="Komentar"
                                />
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })
      )}
    </RecapSection>
  );
};
