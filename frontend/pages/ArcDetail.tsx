import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Plus, Pin, ThumbsUp, ThumbsDown, MessageCircle, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/components/ui/use-toast';
import CreateArcPostDialog from '../components/CreateArcPostDialog';
import backend from '~backend/client';
import type { ArcPost } from '~backend/arcs/types';

export default function ArcDetail() {
  const { id } = useParams<{ id: string }>();
  const arcId = parseInt(id || '0');
  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [showSpoilers, setShowSpoilers] = useState<Record<number, boolean>>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: postsData, isLoading, error } = useQuery({
    queryKey: ['arc-posts', arcId],
    queryFn: () => backend.arcs.listPosts({ arcId, limit: 20 }),
    enabled: !!arcId,
  });

  const createPostMutation = useMutation({
    mutationFn: backend.arcs.createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['arc-posts', arcId] });
      toast({
        title: "Post created!",
        description: "Your discussion post has been added to the Arc.",
      });
    },
    onError: (error) => {
      console.error('Failed to create arc post:', error);
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreatePost = (data: {
    title: string;
    content: string;
    isSpoiler?: boolean;
  }) => {
    createPostMutation.mutate({ ...data, arcId });
  };

  const toggleSpoiler = (postId: number) => {
    setShowSpoilers(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">Failed to load Arc posts. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/arcs">
            <Button variant="ghost" size="sm" className="text-purple-300 hover:text-purple-100">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Arcs
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold anime-gradient-text">Arc Discussion</h1>
            <p className="text-purple-300 mt-1">Join the conversation</p>
          </div>
        </div>
        <Button
          onClick={() => setCreatePostOpen(true)}
          className="anime-gradient hover:opacity-90 shadow-lg"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Post
        </Button>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Card key={i} className="glass-effect border-purple-500/20 p-6 animate-pulse">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-600/30 rounded-full" />
                    <div className="space-y-2">
                      <div className="w-32 h-4 bg-purple-600/30 rounded" />
                      <div className="w-20 h-3 bg-purple-600/20 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-3/4 h-6 bg-purple-600/30 rounded" />
                    <div className="w-full h-4 bg-purple-600/20 rounded" />
                    <div className="w-2/3 h-4 bg-purple-600/20 rounded" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <>
            {postsData?.posts.map((post) => (
              <Card key={post.id} className="glass-effect border-purple-500/20 hover:border-purple-400/30 transition-all duration-300">
                <div className="p-6 space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 ring-2 ring-purple-500/30">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.userId}`} />
                        <AvatarFallback className="bg-purple-600 text-white text-sm">
                          {post.userId.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-purple-100">@{post.userId}</p>
                          {post.isPinned && (
                            <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-300">
                              <Pin className="h-3 w-3 mr-1" />
                              Pinned
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-purple-400">{formatTimeAgo(post.createdAt)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-purple-100">{post.title}</h3>

                  {/* Content */}
                  <div className="space-y-3">
                    {post.isSpoiler ? (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive" className="bg-red-600/20 text-red-300">
                            Spoiler Warning
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleSpoiler(post.id)}
                            className="text-purple-400 hover:text-purple-200"
                          >
                            {showSpoilers[post.id] ? (
                              <>
                                <EyeOff className="h-4 w-4 mr-1" />
                                Hide
                              </>
                            ) : (
                              <>
                                <Eye className="h-4 w-4 mr-1" />
                                Show
                              </>
                            )}
                          </Button>
                        </div>
                        {showSpoilers[post.id] && (
                          <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
                            <p className="text-purple-100 leading-relaxed">{post.content}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-purple-100 leading-relaxed">{post.content}</p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-purple-500/20">
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-green-400 hover:text-green-300 hover:bg-green-500/20"
                      >
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        {post.upvotes}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
                      >
                        <ThumbsDown className="h-4 w-4 mr-1" />
                        {post.downvotes}
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-purple-400 hover:text-purple-200 hover:bg-purple-500/20"
                    >
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Reply
                    </Button>
                  </div>
                </div>
              </Card>
            ))}

            {postsData?.posts.length === 0 && (
              <div className="text-center py-12 glass-effect rounded-lg">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full anime-gradient flex items-center justify-center">
                  <MessageCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-purple-100 mb-2">No discussions yet</h3>
                <p className="text-purple-400 mb-4">Start the first discussion in this Arc!</p>
                <Button
                  onClick={() => setCreatePostOpen(true)}
                  className="anime-gradient hover:opacity-90"
                >
                  Create First Post
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      <CreateArcPostDialog
        open={createPostOpen}
        onOpenChange={setCreatePostOpen}
        onSubmit={handleCreatePost}
      />
    </div>
  );
}
