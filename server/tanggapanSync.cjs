/**
 * Utilitas sinkronisasi tanggapan bersifat append-only.
 *
 * ID dinormalisasi ke string agar `1` dan `"1"` dianggap sama ketika
 * membandingkan snapshot klien dengan baris yang sudah ada di sheet.
 */
function normalizeId(value) {
  if (value === undefined || value === null) return '';
  const numeric = Number(value);
  if (Number.isFinite(numeric)) return String(numeric);
  return String(value).trim();
}

function filterNewTanggapan(items, existingIds) {
  const existing = new Set(
    (Array.isArray(existingIds) ? existingIds : [])
      .map(normalizeId)
      .filter(Boolean)
  );
  const seen = new Set();

  return (Array.isArray(items) ? items : []).filter((item) => {
    if (!item) return false;
    const id = normalizeId(item.id);
    if (!id || existing.has(id) || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

module.exports = { filterNewTanggapan };
