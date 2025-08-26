import { api } from "encore.dev/api";
import { arcsDB } from "./db";
import type { CreateArcPostRequest, ArcPost } from "./types";

// Creates a new post in an Arc channel.
export const createPost = api<CreateArcPostRequest, ArcPost>(
  { expose: true, method: "POST", path: "/arcs/:arcId/posts" },
  async (req) => {
    const userId = "user123"; // TODO: Get from auth when implemented
    
    const row = await arcsDB.queryRow<{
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
      INSERT INTO arc_posts (arc_id, user_id, title, content, is_spoiler)
      VALUES (${req.arcId}, ${userId}, ${req.title}, ${req.content}, ${req.isSpoiler || false})
      RETURNING *
    `;

    if (!row) {
      throw new Error("Failed to create arc post");
    }

    return {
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
    };
  }
);
