import { api } from "encore.dev/api";
import { arcsDB } from "./db";
import type { CreateArcRequest, Arc } from "./types";

// Creates a new Arc channel for anime discussions.
export const createArc = api<CreateArcRequest, Arc>(
  { expose: true, method: "POST", path: "/arcs" },
  async (req) => {
    const row = await arcsDB.queryRow<{
      id: number;
      name: string;
      description: string | null;
      anime_title: string;
      cover_image_url: string | null;
      member_count: number;
      created_at: Date;
    }>`
      INSERT INTO arcs (name, description, anime_title, cover_image_url)
      VALUES (${req.name}, ${req.description || null}, ${req.animeTitle}, ${req.coverImageUrl || null})
      RETURNING *
    `;

    if (!row) {
      throw new Error("Failed to create arc");
    }

    return {
      id: row.id,
      name: row.name,
      description: row.description || undefined,
      animeTitle: row.anime_title,
      coverImageUrl: row.cover_image_url || undefined,
      memberCount: row.member_count,
      createdAt: row.created_at,
    };
  }
);
