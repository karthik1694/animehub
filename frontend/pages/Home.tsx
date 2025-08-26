import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import PostCard from '../components/PostCard';
import CreatePostDialog from '../components/CreatePostDialog';
import backend from '~backend/client';
import type { Post } from '~backend/posts/types';

export default function Home() {
  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [offset, setOffset] = useState(0);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: postsData, isLoading, error } = useQuery({
    queryKey: ['posts', offset],
    queryFn: () => backend.posts.list({ limit: 20, offset }),
  });

  const createPostMutation = useMutation({
    mutationFn: backend.posts.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast({
        title: "Post created!",
        description: "Your post has been shared with the community.",
      });
    },
    onError: (error) => {
      console.error('Failed to create post:', error);
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const reactMutation = useMutation({
    mutationFn: ({ postId, reactionType }: { postId: number; reactionType: string }) =>
      backend.posts.react({ postId, reactionType: reactionType as any }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
    onError: (error) => {
      console.error('Failed to react to post:', error);
      toast({
        title: "Error",
        description: "Failed to react to post. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (postsData?.posts) {
      if (offset === 0) {
        setPosts(postsData.posts);
      } else {
        setPosts(prev => [...prev, ...postsData.posts]);
      }
    }
  }, [postsData, offset]);

  const handleCreatePost = (data: {
    content: string;
    animeTags: string[];
    genreTags: string[];
    mediaUrls: string[];
  }) => {
    createPostMutation.mutate(data);
  };

  const handleReaction = (postId: number, reactionType: string) => {
    reactMutation.mutate({ postId, reactionType });
  };

  const loadMore = () => {
    if (postsData?.hasMore) {
      setOffset(prev => prev + 20);
    }
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">Failed to load posts. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold anime-gradient-text">Welcome to AnimeHub</h1>
          <p className="text-purple-300 mt-2">Discover the latest from the anime community</p>
        </div>
        <Button
          onClick={() => setCreatePostOpen(true)}
          className="anime-gradient hover:opacity-90 shadow-lg"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Post
        </Button>
      </div>

      {/* Posts Feed */}
      <div className="space-y-6">
        {isLoading && offset === 0 ? (
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="glass-effect rounded-lg p-6 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-600/30 rounded-full" />
                  <div className="space-y-2">
                    <div className="w-24 h-4 bg-purple-600/30 rounded" />
                    <div className="w-16 h-3 bg-purple-600/20 rounded" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-4 bg-purple-600/20 rounded" />
                  <div className="w-3/4 h-4 bg-purple-600/20 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onReaction={handleReaction}
              />
            ))}
            
            {postsData?.hasMore && (
              <div className="text-center py-6">
                <Button
                  onClick={loadMore}
                  variant="outline"
                  className="border-purple-500/30 text-purple-300 hover:bg-purple-500/20"
                  disabled={isLoading}
                >
                  {isLoading ? 'Loading...' : 'Load More'}
                </Button>
              </div>
            )}
          </>
        )}

        {posts.length === 0 && !isLoading && (
          <div className="text-center py-12 glass-effect rounded-lg">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full anime-gradient flex items-center justify-center">
              <Plus className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-purple-100 mb-2">No posts yet</h3>
            <p className="text-purple-400 mb-4">Be the first to share something with the community!</p>
            <Button
              onClick={() => setCreatePostOpen(true)}
              className="anime-gradient hover:opacity-90"
            >
              Create First Post
            </Button>
          </div>
        )}
      </div>

      <CreatePostDialog
        open={createPostOpen}
        onOpenChange={setCreatePostOpen}
        onSubmit={handleCreatePost}
      />
    </div>
  );
}
