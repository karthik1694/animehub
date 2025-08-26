export interface Arc {
  id: number;
  name: string;
  description?: string;
  animeTitle: string;
  coverImageUrl?: string;
  memberCount: number;
  createdAt: Date;
}

export interface ArcPost {
  id: number;
  arcId: number;
  userId: string;
  title: string;
  content: string;
  isSpoiler: boolean;
  upvotes: number;
  downvotes: number;
  isPinned: boolean;
  createdAt: Date;
}

export interface CreateArcRequest {
  name: string;
  description?: string;
  animeTitle: string;
  coverImageUrl?: string;
}

export interface ListArcsResponse {
  arcs: Arc[];
}

export interface CreateArcPostRequest {
  arcId: number;
  title: string;
  content: string;
  isSpoiler?: boolean;
}

export interface ListArcPostsRequest {
  arcId: number;
  limit?: number;
  offset?: number;
}

export interface ListArcPostsResponse {
  posts: ArcPost[];
  hasMore: boolean;
}
