import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { CommentThread } from '../CommentThread';
import { PROSPEK_META } from '../../data/prospek';
import { ProspekKategori, SupervisoryComment } from '../../types/logbook';
import { RecapSection } from './RecapSection';
import { commentsFor, type RecapData } from './recapUtils';

interface Props {
  data: RecapData;
  comments: SupervisoryComment[];
  employeeId: number;
  canComment: boolean;
  onChanged: () => void;
}

const PROSPEK_ORDER = Object.keys(PROSPEK_META) as ProspekKategori[];

export const RecapProspek: React.FC<Props> = ({ data, comments, employeeId, canComment, onChanged }) => {
  const firstWithData =
    PROSPEK_ORDER.find((kategori) => data.prospekItems.some((item) => item.kategori === kategori)) ??
    'perorangan';
  const [active, setActive] = useState<ProspekKategori>(firstWithData);
  const [openId, setOpenId] = useState<number | null>(null);

  const meta = PROSPEK_META[active];
  const rows = data.prospekItems.filter((item) => item.kategori === active);
  const counts = Object.fromEntries(
    PROSPEK_ORDER.map((kategori) => [
      kategori,
      data.prospekItems.filter((item) => item.kategori === kategori).length,
    ])
  ) as Record<ProspekKategori, number>;
  const colCount = 7 + (meta.jumlahCol ? 1 : 0) + (meta.potensiCol ? 1 : 0);

  return (
    <RecapSection
      id="section-prospek"
      title="Pipeline Prospek"
      subtitle="9 daftar prospek per kategori"
      count={data.prospekItems.length}
      employeeId={employeeId}
      section="PROSPEK"
      comments={comments}
      canComment={canComment}
      onChanged={onChanged}
    >
      <div className="g-card" style={{ padding: 10 }}>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
          {PROSPEK_ORDER.map((kategori) => (
            <button
              key={kategori}
              type="button"
              className={`g-btn ${active === kategori ? 'g-btn-primary' : 'g-btn-normal'}`}
              style={{ height: 30, padding: '0 10px', fontSize: 12, flexShrink: 0, gap: 6 }}
              onClick={() => {
                setActive(kategori);
                setOpenId(null);
              }}
            >
              <span>{PROSPEK_META[kategori].label.replace('Daftar ', '')}</span>
              <span style={{ fontSize: 11, opacity: 0.8 }}>({counts[kategori]})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="g-card" style={{ padding: 14 }}>
        <div className="g-table-wrap">
          <table className="g-table">
            <thead>
              <tr>
                <th>No</th>
                <th>{meta.namaCol}</th>
                {meta.jumlahCol && <th>{meta.jumlahCol}</th>}
                <th>Alamat / Kota</th>
                <th>Kontak &amp; Email</th>
                {meta.potensiCol && <th>{meta.potensiCol}</th>}
                <th>Marketing &amp; Kunjungan</th>
                <th>Monitoring Rutin</th>
                <th>Komentar</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={colCount} style={{ textAlign: 'center', color: 'var(--g-color-text-secondary)' }}>
                    Belum ada data pada {meta.label}.
                  </td>
                </tr>
              ) : (
                rows.map((item, index) => {
                  const recordComments = commentsFor(comments, 'PROSPEK', item.id);
                  return (
                    <React.Fragment key={item.id}>
                      <tr>
                        <td>{index + 1}</td>
                        <td style={{ fontWeight: 600 }}>{item.nama}</td>
                        {meta.jumlahCol && <td>{item.jumlah ?? '-'}</td>}
                        <td>
                          <div>{item.alamat || '-'}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
                            {item.wilayah ? `${item.wilayah}, ` : ''}
                            {item.kota || '-'}
                          </div>
                        </td>
                        <td>
                          <div>
                            {item.kontak_person ? `${item.kontak_person} • ` : ''}
                            {item.no_hp_kantor || '-'}
                          </div>
                          <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
                            {item.no_fax ? `Fax ${item.no_fax} • ` : ''}
                            {item.alamat_email || '-'}
                          </div>
                        </td>
                        {meta.potensiCol && <td>{item.potensi || '-'}</td>}
                        <td>
                          <div>
                            <strong>{item.marketing_pic || '-'}</strong>
                            {item.tanggal_kunjungan ? ` (${item.tanggal_kunjungan})` : ''}
                          </div>
                          <div style={{ fontSize: 11.5, color: 'var(--g-color-text-secondary)' }}>
                            {item.keterangan_kunjungan || '-'}
                          </div>
                        </td>
                        <td>{item.monitoring_rutin || '-'}</td>
                        <td>
                          <button
                            type="button"
                            className="g-btn g-btn-outlined"
                            style={{ height: 26, padding: '0 8px', fontSize: 11 }}
                            aria-label={`Komentar (${recordComments.length})`}
                            title="Buka/tutup komentar"
                            onClick={() => setOpenId(openId === item.id ? null : item.id)}
                          >
                            <MessageSquare size={12} /> {recordComments.length}
                          </button>
                        </td>
                      </tr>
                      {openId === item.id && (
                        <tr>
                          <td colSpan={colCount} style={{ background: 'var(--g-color-base-generic)' }}>
                            <CommentThread
                              employeeId={employeeId}
                              section="PROSPEK"
                              recordId={item.id}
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
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </RecapSection>
  );
};
