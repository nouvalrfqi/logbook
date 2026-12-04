-- Komentar general RCEO untuk satu cabang.
-- Satu reviewer punya satu catatan per cabang; edit = upsert.

CREATE TABLE IF NOT EXISTS branch_comments (
  id          BIGSERIAL PRIMARY KEY,
  branch_id   BIGINT NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  reviewer_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  body        TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_branch_comment_body CHECK (length(trim(body)) > 0)
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_branch_comments_reviewer
  ON branch_comments (branch_id, reviewer_id);

CREATE INDEX IF NOT EXISTS idx_branch_comments_branch
  ON branch_comments (branch_id, created_at);
