-- Komentar supervisi: satu per reviewer per section/record, dapat diedit penulisnya.
-- Sebelumnya tabel bersifat append-only sehingga satu reviewer bisa punya banyak baris.

ALTER TABLE supervisory_comments ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ;

-- Baris lama dianggap belum pernah diedit.
UPDATE supervisory_comments SET updated_at = created_at WHERE updated_at IS NULL;
ALTER TABLE supervisory_comments ALTER COLUMN updated_at SET NOT NULL;
ALTER TABLE supervisory_comments ALTER COLUMN updated_at SET DEFAULT now();

-- Rapikan duplikat lama: simpan baris terbaru per (employee, section, record, reviewer).
WITH ranked AS (
  SELECT id,
         row_number() OVER (
           PARTITION BY employee_id, section, COALESCE(record_id, 0), reviewer_id
           ORDER BY created_at DESC, id DESC
         ) AS rn
  FROM supervisory_comments
)
DELETE FROM supervisory_comments c
USING ranked r
WHERE c.id = r.id AND r.rn > 1;

-- Unique per reviewer untuk komentar yang menempel pada satu record.
CREATE UNIQUE INDEX IF NOT EXISTS uq_comments_record_reviewer
  ON supervisory_comments (employee_id, section, record_id, reviewer_id)
  WHERE record_id IS NOT NULL;

-- Unique per reviewer untuk komentar level section (record_id NULL).
CREATE UNIQUE INDEX IF NOT EXISTS uq_comments_section_reviewer
  ON supervisory_comments (employee_id, section, reviewer_id)
  WHERE record_id IS NULL;
