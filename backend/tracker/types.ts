export type WatchStatus = 'watching' | 'completed' | 'on_hold' | 'dropped' | 'plan_to_watch';
export type ReadStatus = 'reading' | 'completed' | 'on_hold' | 'dropped' | 'plan_to_read';

export interface WatchlistItem {
  id: number;
  userId: string;
  animeTitle: string;
  totalEpisodes?: number;
  watchedEpisodes: number;
  status: WatchStatus;
  rating?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReadingListItem {
  id: number;
  userId: string;
  mangaTitle: string;
  totalChapters?: number;
  readChapters: number;
  status: ReadStatus;
  rating?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AddToWatchlistRequest {
  animeTitle: string;
  totalEpisodes?: number;
  status: WatchStatus;
}

export interface UpdateWatchlistRequest {
  id: number;
  watchedEpisodes?: number;
  status?: WatchStatus;
  rating?: number;
  notes?: string;
}

export interface AddToReadingListRequest {
  mangaTitle: string;
  totalChapters?: number;
  status: ReadStatus;
}

export interface UpdateReadingListRequest {
  id: number;
  readChapters?: number;
  status?: ReadStatus;
  rating?: number;
  notes?: string;
}

export interface GetWatchlistResponse {
  items: WatchlistItem[];
}

export interface GetReadingListResponse {
  items: ReadingListItem[];
}
