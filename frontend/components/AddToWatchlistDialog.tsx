import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { WatchStatus } from '~backend/tracker/types';

interface AddToWatchlistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    animeTitle: string;
    totalEpisodes?: number;
    status: WatchStatus;
  }) => void;
}

const statusOptions = [
  { value: 'watching', label: 'Currently Watching' },
  { value: 'plan_to_watch', label: 'Plan to Watch' },
  { value: 'completed', label: 'Completed' },
  { value: 'on_hold', label: 'On Hold' },
  { value: 'dropped', label: 'Dropped' },
];

export default function AddToWatchlistDialog({ open, onOpenChange, onSubmit }: AddToWatchlistDialogProps) {
  const [animeTitle, setAnimeTitle] = useState('');
  const [totalEpisodes, setTotalEpisodes] = useState('');
  const [status, setStatus] = useState<WatchStatus>('plan_to_watch');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!animeTitle.trim()) return;
    
    onSubmit({
      animeTitle: animeTitle.trim(),
      totalEpisodes: totalEpisodes ? parseInt(totalEpisodes) : undefined,
      status,
    });
    
    // Reset form
    setAnimeTitle('');
    setTotalEpisodes('');
    setStatus('plan_to_watch');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-effect border-purple-500/30 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-purple-100">Add to Watchlist</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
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
            <Label htmlFor="totalEpisodes" className="text-purple-300">Total Episodes (Optional)</Label>
            <Input
              id="totalEpisodes"
              type="number"
              placeholder="e.g., 24"
              value={totalEpisodes}
              onChange={(e) => setTotalEpisodes(e.target.value)}
              className="bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400"
              min="1"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-purple-300">Status</Label>
            <Select value={status} onValueChange={(value) => setStatus(value as WatchStatus)}>
              <SelectTrigger className="bg-slate-800/50 border-purple-500/30 text-purple-100 focus:border-cyan-400">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-purple-500/30">
                {statusOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className="text-purple-100 focus:bg-purple-500/20"
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
              disabled={!animeTitle.trim()}
              className="flex-1 anime-gradient hover:opacity-90 disabled:opacity-50"
            >
              Add to Watchlist
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
