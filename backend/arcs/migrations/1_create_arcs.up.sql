CREATE TABLE arcs (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  anime_title TEXT NOT NULL,
  cover_image_url TEXT,
  member_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_arcs_anime_title ON arcs(anime_title);
CREATE INDEX idx_arcs_member_count ON arcs(member_count DESC);
