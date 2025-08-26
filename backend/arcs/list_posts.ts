import { api } from "encore.dev/api";
import { arcsDB } from "./db";
import type { ListArcPostsRequest, ListArcPostsResponse, ArcPost } from "./types";

// Retrieves posts from an Arc channel with pagination.
export const listPosts = api<ListArcPostsRequest, ListArcPostsResponse>(
  { expose: true, method: "GET", path: "/arcs/:arcId/posts" },
  async (req) => {
    const limit = req.limit || 20;
    const offset = req.offset || 0;
    
    const rows = await arcsDB.queryAll<{
      id: number;
      arc_id: number;
      user_id: string;
      title: string;
      content: string;
      is_spoiler: boolean;
      upvotes: number;
      downvotes: number;
      is_pinned: boolean;
      created_at: Date;
    }>`
      SELECT * FROM arc_posts 
      WHERE arc_id = ${req.arcId}
      ORDER BY is_pinned DESC, created_at DESC
      LIMIT ${limit + 1} OFFSET ${offset}
    `;
    
    const hasMore = rows.length > limit;
    const posts: ArcPost[] = rows.slice(0, limit).map(row => ({
      id: row.id,
      arcId: row.arc_id,
      userId: row.user_id,
      title: row.title,
      content: row.content,
      isSpoiler: row.is_spoiler,
      upvotes: row.upvotes,
      downvotes: row.downvotes,
      isPinned: row.is_pinned,
      createdAt: row.created_at,
    }));
    
    return { posts, hasMore };
  }
);
