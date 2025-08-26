import { useState } from 'react';
import { Heart, MessageCircle, Share, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { Post } from '~backend/posts/types';

interface PostCardProps {
  post: Post;
  onReaction?: (postId: number, reactionType: string) => void;
}

const reactionEmojis = {
  like: '❤️',
  kawaii: '🥺',
  senpai: '😍',
  lol: '😂',
};

export default function PostCard({ post, onReaction }: PostCardProps) {
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);

  const handleReaction = (reactionType: string) => {
    setSelectedReaction(reactionType);
    onReaction?.(post.id, reactionType);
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

  return (
    <Card className="glass-effect border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 overflow-hidden">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 ring-2 ring-purple-500/30">
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.userId}`} />
              <AvatarFallback className="bg-purple-600 text-white">
                {post.userId.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-purple-100">@{post.userId}</p>
              <p className="text-sm text-purple-400">{formatTimeAgo(post.createdAt)}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-purple-400 hover:text-purple-200">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <p className="text-purple-100 leading-relaxed">{post.content}</p>
          
          {/* Media */}
          {post.mediaUrls && post.mediaUrls.length > 0 && (
            <div className="grid grid-cols-2 gap-2 rounded-lg overflow-hidden">
              {post.mediaUrls.slice(0, 4).map((url, index) => (
                <div
                  key={index}
                  className="aspect-square bg-slate-800 rounded-lg overflow-hidden relative group cursor-pointer"
                >
                  <img
                    src={url}
                    alt={`Post media ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {index === 3 && post.mediaUrls.length > 4 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-white font-semibold">+{post.mediaUrls.length - 4}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Tags */}
          {(post.animeTags.length > 0 || post.genreTags.length > 0) && (
            <div className="flex flex-wrap gap-2">
              {post.animeTags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-purple-600/20 text-purple-300 hover:bg-purple-600/30 cursor-pointer"
                >
                  #{tag}
                </Badge>
              ))}
              {post.genreTags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-cyan-600/20 text-cyan-300 hover:bg-cyan-600/30 cursor-pointer"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-purple-500/20">
          <div className="flex items-center gap-4">
            {/* Reactions */}
            <div className="flex items-center gap-1">
              {Object.entries(reactionEmojis).map(([type, emoji]) => (
                <Button
                  key={type}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleReaction(type)}
                  className={`text-xs hover:bg-purple-500/20 ${
                    selectedReaction === type ? 'bg-purple-500/30' : ''
                  }`}
                >
                  <span className="mr-1">{emoji}</span>
                  <span className="text-purple-300">
                    {post.reactions[type] || 0}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-purple-400 hover:text-purple-200">
              <MessageCircle className="h-4 w-4 mr-1" />
              <span className="text-sm">Reply</span>
            </Button>
            <Button variant="ghost" size="sm" className="text-purple-400 hover:text-purple-200">
              <Share className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
