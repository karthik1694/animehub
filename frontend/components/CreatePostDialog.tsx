import { useState } from 'react';
import { X, Image, Tag, Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface CreatePostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    content: string;
    animeTags: string[];
    genreTags: string[];
    mediaUrls: string[];
  }) => void;
}

export default function CreatePostDialog({ open, onOpenChange, onSubmit }: CreatePostDialogProps) {
  const [content, setContent] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [animeTags, setAnimeTags] = useState<string[]>([]);
  const [genreTags, setGenreTags] = useState<string[]>([]);
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);

  const handleAddTag = (type: 'anime' | 'genre') => {
    if (!tagInput.trim()) return;
    
    const tag = tagInput.trim().toLowerCase();
    if (type === 'anime') {
      if (!animeTags.includes(tag)) {
        setAnimeTags([...animeTags, tag]);
      }
    } else {
      if (!genreTags.includes(tag)) {
        setGenreTags([...genreTags, tag]);
      }
    }
    setTagInput('');
  };

  const removeTag = (tag: string, type: 'anime' | 'genre') => {
    if (type === 'anime') {
      setAnimeTags(animeTags.filter(t => t !== tag));
    } else {
      setGenreTags(genreTags.filter(t => t !== tag));
    }
  };

  const handleSubmit = () => {
    if (!content.trim()) return;
    
    onSubmit({
      content: content.trim(),
      animeTags,
      genreTags,
      mediaUrls,
    });
    
    // Reset form
    setContent('');
    setAnimeTags([]);
    setGenreTags([]);
    setMediaUrls([]);
    setTagInput('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-effect border-purple-500/30 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-purple-100">Create New Post</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Content */}
          <Textarea
            placeholder="What's happening in the anime world?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-32 bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400 resize-none"
          />

          {/* Tags */}
          <div className="space-y-3">
            <div className="flex gap-2">
              <Input
                placeholder="Add anime or genre tags..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag('anime');
                  }
                }}
                className="bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => handleAddTag('anime')}
                className="border-purple-500/30 text-purple-300 hover:bg-purple-500/20"
              >
                <Tag className="h-4 w-4 mr-1" />
                Anime
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleAddTag('genre')}
                className="border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20"
              >
                <Tag className="h-4 w-4 mr-1" />
                Genre
              </Button>
            </div>

            {/* Tag Display */}
            {(animeTags.length > 0 || genreTags.length > 0) && (
              <div className="flex flex-wrap gap-2">
                {animeTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-purple-600/20 text-purple-300 hover:bg-purple-600/30"
                  >
                    #{tag}
                    <button
                      onClick={() => removeTag(tag, 'anime')}
                      className="ml-1 hover:text-purple-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
                {genreTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-cyan-600/20 text-cyan-300 hover:bg-cyan-600/30"
                  >
                    #{tag}
                    <button
                      onClick={() => removeTag(tag, 'genre')}
                      className="ml-1 hover:text-cyan-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-purple-500/20">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-purple-400 hover:text-purple-200 hover:bg-purple-500/20"
              >
                <Image className="h-4 w-4 mr-1" />
                Media
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-purple-400 hover:text-purple-200 hover:bg-purple-500/20"
              >
                <Smile className="h-4 w-4 mr-1" />
                Emoji
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-purple-400">
                {content.length}/500
              </span>
              <Button
                onClick={handleSubmit}
                disabled={!content.trim() || content.length > 500}
                className="anime-gradient hover:opacity-90 disabled:opacity-50"
              >
                Post
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
