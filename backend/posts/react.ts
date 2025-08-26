import { api } from "encore.dev/api";
import { postsDB } from "./db";
import type { ReactToPostRequest } from "./types";

// Adds or removes a reaction to a post.
export const react = api<ReactToPostRequest, { success: boolean }>(
  { expose: true, method: "POST", path: "/posts/:postId/react" },
  async (req) => {
    const userId = "user123"; // TODO: Get from auth when implemented
    
    // Check if reaction already exists
    const existingReaction = await postsDB.queryRow`
      SELECT id FROM reactions 
      WHERE post_id = ${req.postId} AND user_id = ${userId} AND reaction_type = ${req.reactionType}
    `;
    
    if (existingReaction) {
      // Remove reaction
      await postsDB.exec`
        DELETE FROM reactions 
        WHERE post_id = ${req.postId} AND user_id = ${userId} AND reaction_type = ${req.reactionType}
      `;
    } else {
      // Add reaction
      await postsDB.exec`
        INSERT INTO reactions (post_id, user_id, reaction_type)
        VALUES (${req.postId}, ${userId}, ${req.reactionType})
        ON CONFLICT (post_id, user_id, reaction_type) DO NOTHING
      `;
    }
    
    return { success: true };
  }
);
