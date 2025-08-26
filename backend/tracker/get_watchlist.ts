import { api } from "encore.dev/api";
import { trackerDB } from "./db";
import type { GetWatchlistResponse, WatchlistItem } from "./types";

// Retrieves the user's watchlist.
export const getWatchlist = api<void, GetWatchlistResponse>(
  { expose: true, method: "GET", path: "/tracker/watchlist" },
  async () => {
    const userId = "user123"; // TODO: Get from auth when implemented
    
    const rows = await trackerDB.queryAll<{
      id: number;
      user_id: string;
      anime_title: string;
      total_episodes: number | null;
      watched_episodes: number;
      status: string;
      rating: number | null;
      notes: string | null;
      created_at: Date;
      updated_at: Date;
    }>`
      SELECT * FROM watchlist_items 
      WHERE user_id = ${userId}
      ORDER BY updated_at DESC
    `;

    const items: WatchlistItem[] = rows.map(row => ({
      id: row.id,
      userId: row.user_id,
      animeTitle: row.anime_title,
      totalEpisodes: row.total_episodes || undefined,
      watchedEpisodes: row.watched_episodes,
      status: row.status as any,
      rating: row.rating || undefined,
      notes: row.notes || undefined,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));

    return { items };
  }
);
