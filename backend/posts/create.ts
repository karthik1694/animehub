import { api } from "encore.dev/api";
import { postsDB } from "./db";
import type { CreatePostRequest, Post } from "./types";

// Creates a new post.
export const create = api<CreatePostRequest, Post>(
  { expose: true, method: "POST", path: "/posts" },
  async (req) => {
    const userId = "user123"; // TODO: Get from auth when implemented
    
    const row = await postsDB.queryRow<{
      id: number;
      user_id: string;
      content: string;
      media_urls: string[];
      anime_tags: string[];
      genre_tags: string[];
      reactions: Record<string, number>;
      created_at: Date;
      updated_at: Date;
    }>`
      INSERT INTO posts (user_id, content, media_urls, anime_tags, genre_tags)
      VALUES (${userId}, ${req.content}, ${req.mediaUrls || []}, ${req.animeTags || []}, ${req.genreTags || []})
      RETURNING *
    `;

    if (!row) {
      throw new Error("Failed to create post");
    }

    return {
      id: row.id,
      userId: row.user_id,
      content: row.content,
      mediaUrls: row.media_urls,
      animeTags: row.anime_tags,
      genreTags: row.genre_tags,
      reactions: row.reactions,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
);
