import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

interface CreateArcPostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    title: string;
    content: string;
    isSpoiler?: boolean;
  }) => void;
}

export default function CreateArcPostDialog({ open, onOpenChange, onSubmit }: CreateArcPostDialogProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSpoiler, setIsSpoiler] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) return;
    
    onSubmit({
      title: title.trim(),
      content: content.trim(),
      isSpoiler,
    });
    
    // Reset form
    setTitle('');
    setContent('');
    setIsSpoiler(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-effect border-purple-500/30 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-purple-100">Create Discussion Post</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-purple-300">Title</Label>
            <Input
              id="title"
              placeholder="What do you want to discuss?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content" className="text-purple-300">Content</Label>
            <Textarea
              id="content"
              placeholder="Share your thoughts, theories, or questions..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-32 bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400 resize-none"
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="spoiler"
              checked={isSpoiler}
              onCheckedChange={(checked) => setIsSpoiler(checked as boolean)}
              className="border-purple-500/30 data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600"
            />
            <Label htmlFor="spoiler" className="text-purple-300 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-400" />
              Contains spoilers
            </Label>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 border-purple-500/30 text-purple-300 hover:bg-purple-500/20"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!title.trim() || !content.trim()}
              className="flex-1 anime-gradient hover:opacity-90 disabled:opacity-50"
            >
              Create Post
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
