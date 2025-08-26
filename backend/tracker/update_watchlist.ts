import { api } from "encore.dev/api";
import { trackerDB } from "./db";
import type { UpdateWatchlistRequest, WatchlistItem } from "./types";

// Updates a watchlist item's progress and details.
export const updateWatchlist = api<UpdateWatchlistRequest, WatchlistItem>(
  { expose: true, method: "PUT", path: "/tracker/watchlist/:id" },
  async (req) => {
    const userId = "user123"; // TODO: Get from auth when implemented
    
    const updates: string[] = [];
    const params: any[] = [];
    let paramIndex = 1;
    
    if (req.watchedEpisodes !== undefined) {
      updates.push(`watched_episodes = $${paramIndex++}`);
      params.push(req.watchedEpisodes);
    }
    
    if (req.status !== undefined) {
      updates.push(`status = $${paramIndex++}`);
      params.push(req.status);
    }
    
    if (req.rating !== undefined) {
      updates.push(`rating = $${paramIndex++}`);
      params.push(req.rating);
    }
    
    if (req.notes !== undefined) {
      updates.push(`notes = $${paramIndex++}`);
      params.push(req.notes);
    }
    
    updates.push(`updated_at = NOW()`);
    
    const query = `
      UPDATE watchlist_items 
      SET ${updates.join(', ')}
      WHERE id = $${paramIndex++} AND user_id = $${paramIndex++}
      RETURNING *
    `;
    params.push(req.id, userId);
    
    const row = await trackerDB.rawQueryRow<{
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
    }>(query, ...params);

    if (!row) {
      throw new Error("Watchlist item not found");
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
