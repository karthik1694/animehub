import { api } from "encore.dev/api";
import { arcsDB } from "./db";
import type { ListArcsResponse, Arc } from "./types";

// Retrieves all Arc channels ordered by member count.
export const listArcs = api<void, ListArcsResponse>(
  { expose: true, method: "GET", path: "/arcs" },
  async () => {
    const rows = await arcsDB.queryAll<{
      id: number;
      name: string;
      description: string | null;
      anime_title: string;
      cover_image_url: string | null;
      member_count: number;
      created_at: Date;
    }>`
      SELECT * FROM arcs 
      ORDER BY member_count DESC, created_at DESC
    `;

    const arcs: Arc[] = rows.map(row => ({
      id: row.id,
      name: row.name,
      description: row.description || undefined,
      animeTitle: row.anime_title,
      coverImageUrl: row.cover_image_url || undefined,
      memberCount: row.member_count,
      createdAt: row.created_at,
    }));

    return { arcs };
  }
);
