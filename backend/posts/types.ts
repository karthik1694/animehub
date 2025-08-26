export interface Post {
  id: number;
  userId: string;
  content: string;
  mediaUrls: string[];
  animeTags: string[];
  genreTags: string[];
  reactions: Record<string, number>;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePostRequest {
  content: string;
  mediaUrls?: string[];
  animeTags?: string[];
  genreTags?: string[];
}

export interface ListPostsRequest {
  limit?: number;
  offset?: number;
  userId?: string;
  animeTag?: string;
}

export interface ListPostsResponse {
  posts: Post[];
  hasMore: boolean;
}

export interface ReactToPostRequest {
  postId: number;
  reactionType: 'like' | 'kawaii' | 'senpai' | 'lol';
}
