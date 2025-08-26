import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface CreateArcDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    name: string;
    description?: string;
    animeTitle: string;
    coverImageUrl?: string;
  }) => void;
}

export default function CreateArcDialog({ open, onOpenChange, onSubmit }: CreateArcDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [animeTitle, setAnimeTitle] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !animeTitle.trim()) return;
    
    onSubmit({
      name: name.trim(),
      description: description.trim() || undefined,
      animeTitle: animeTitle.trim(),
      coverImageUrl: coverImageUrl.trim() || undefined,
    });
    
    // Reset form
    setName('');
    setDescription('');
    setAnimeTitle('');
    setCoverImageUrl('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-effect border-purple-500/30 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-purple-100">Create New Arc Channel</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-purple-300">Arc Name</Label>
            <Input
              id="name"
              placeholder="e.g., Attack on Titan Discussion"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="animeTitle" className="text-purple-300">Anime Title</Label>
            <Input
              id="animeTitle"
              placeholder="e.g., Attack on Titan"
              value={animeTitle}
              onChange={(e) => setAnimeTitle(e.target.value)}
              className="bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-purple-300">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Describe what this Arc is about..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400 resize-none"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="coverImage" className="text-purple-300">Cover Image URL (Optional)</Label>
            <Input
              id="coverImage"
              placeholder="https://example.com/image.jpg"
              value={coverImageUrl}
              onChange={(e) => setCoverImageUrl(e.target.value)}
              className="bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400"
            />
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
              disabled={!name.trim() || !animeTitle.trim()}
              className="flex-1 anime-gradient hover:opacity-90 disabled:opacity-50"
            >
              Create Arc
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
