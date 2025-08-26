import { api } from "encore.dev/api";
import { trackerDB } from "./db";
import type { AddToWatchlistRequest, WatchlistItem } from "./types";

// Adds an anime to the user's watchlist.
export const addToWatchlist = api<AddToWatchlistRequest, WatchlistItem>(
  { expose: true, method: "POST", path: "/tracker/watchlist" },
  async (req) => {
    const userId = "user123"; // TODO: Get from auth when implemented
    
    const row = await trackerDB.queryRow<{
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
      INSERT INTO watchlist_items (user_id, anime_title, total_episodes, status)
      VALUES (${userId}, ${req.animeTitle}, ${req.totalEpisodes || null}, ${req.status})
      ON CONFLICT (user_id, anime_title) 
      DO UPDATE SET status = EXCLUDED.status, updated_at = NOW()
      RETURNING *
    `;

    if (!row) {
      throw new Error("Failed to add to watchlist");
    }

    return {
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
    };
  }
);
