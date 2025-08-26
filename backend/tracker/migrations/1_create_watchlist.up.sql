CREATE TABLE watchlist_items (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  anime_title TEXT NOT NULL,
  total_episodes INTEGER,
  watched_episodes INTEGER DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('watching', 'completed', 'on_hold', 'dropped', 'plan_to_watch')),
  rating INTEGER CHECK (rating >= 1 AND rating <= 10),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, anime_title)
);

CREATE INDEX idx_watchlist_user_id ON watchlist_items(user_id);
CREATE INDEX idx_watchlist_status ON watchlist_items(status);
