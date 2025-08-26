CREATE TABLE reading_list_items (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  manga_title TEXT NOT NULL,
  total_chapters INTEGER,
  read_chapters INTEGER DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('reading', 'completed', 'on_hold', 'dropped', 'plan_to_read')),
  rating INTEGER CHECK (rating >= 1 AND rating <= 10),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, manga_title)
);

CREATE INDEX idx_reading_list_user_id ON reading_list_items(user_id);
CREATE INDEX idx_reading_list_status ON reading_list_items(status);
