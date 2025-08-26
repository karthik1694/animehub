import { api } from "encore.dev/api";
import { postsDB } from "./db";
import type { ListPostsRequest, ListPostsResponse, Post } from "./types";

// Retrieves posts with pagination and filtering options.
export const list = api<ListPostsRequest, ListPostsResponse>(
  { expose: true, method: "GET", path: "/posts" },
  async (req) => {
    const limit = req.limit || 20;
    const offset = req.offset || 0;
    
    let query = `
      SELECT p.*, 
             COALESCE(
               json_object_agg(r.reaction_type, r.count) FILTER (WHERE r.reaction_type IS NOT NULL),
               '{}'::json
             ) as reactions
      FROM posts p
      LEFT JOIN (
        SELECT post_id, reaction_type, COUNT(*) as count
        FROM reactions
        GROUP BY post_id, reaction_type
      ) r ON p.id = r.post_id
    `;
    
    const params: any[] = [];
    const conditions: string[] = [];
    
    if (req.userId) {
      conditions.push(`p.user_id = $${params.length + 1}`);
      params.push(req.userId);
    }
    
    if (req.animeTag) {
      conditions.push(`$${params.length + 1} = ANY(p.anime_tags)`);
      params.push(req.animeTag);
    }
    
    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }
    
    query += ` GROUP BY p.id ORDER BY p.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit + 1, offset);
    
    const rows = await postsDB.rawQueryAll<{
      id: number;
      user_id: string;
      content: string;
      media_urls: string[];
      anime_tags: string[];
      genre_tags: string[];
      reactions: Record<string, number>;
      created_at: Date;
      updated_at: Date;
    }>(query, ...params);
    
    const hasMore = rows.length > limit;
    const posts = rows.slice(0, limit).map(row => ({
      id: row.id,
      userId: row.user_id,
      content: row.content,
      mediaUrls: row.media_urls,
      animeTags: row.anime_tags,
      genreTags: row.genre_tags,
      reactions: row.reactions,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
    
    return { posts, hasMore };
  }
);
