CREATE TABLE arc_posts (
  id BIGSERIAL PRIMARY KEY,
  arc_id BIGINT NOT NULL REFERENCES arcs(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  is_spoiler BOOLEAN DEFAULT FALSE,
  upvotes INTEGER DEFAULT 0,
  downvotes INTEGER DEFAULT 0,
  is_pinned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_arc_posts_arc_id ON arc_posts(arc_id);
CREATE INDEX idx_arc_posts_created_at ON arc_posts(created_at DESC);
CREATE INDEX idx_arc_posts_pinned ON arc_posts(is_pinned DESC, created_at DESC);
