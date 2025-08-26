import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Play, Book, Star, Clock, CheckCircle, Pause, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import AddToWatchlistDialog from '../components/AddToWatchlistDialog';
import backend from '~backend/client';
import type { WatchlistItem, WatchStatus } from '~backend/tracker/types';

const statusIcons = {
  watching: Play,
  completed: CheckCircle,
  on_hold: Pause,
  dropped: X,
  plan_to_watch: Clock,
};

const statusColors = {
  watching: 'text-green-400 bg-green-500/20',
  completed: 'text-blue-400 bg-blue-500/20',
  on_hold: 'text-yellow-400 bg-yellow-500/20',
  dropped: 'text-red-400 bg-red-500/20',
  plan_to_watch: 'text-purple-400 bg-purple-500/20',
};

export default function Tracker() {
  const [addToWatchlistOpen, setAddToWatchlistOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: watchlistData, isLoading, error } = useQuery({
    queryKey: ['watchlist'],
    queryFn: () => backend.tracker.getWatchlist(),
  });

  const addToWatchlistMutation = useMutation({
    mutationFn: backend.tracker.addToWatchlist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
      toast({
        title: "Added to watchlist!",
        description: "Anime has been added to your watchlist.",
      });
    },
    onError: (error) => {
      console.error('Failed to add to watchlist:', error);
      toast({
        title: "Error",
        description: "Failed to add to watchlist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateWatchlistMutation = useMutation({
    mutationFn: backend.tracker.updateWatchlist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
      toast({
        title: "Updated!",
        description: "Your progress has been updated.",
      });
    },
    onError: (error) => {
      console.error('Failed to update watchlist:', error);
      toast({
        title: "Error",
        description: "Failed to update progress. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddToWatchlist = (data: {
    animeTitle: string;
    totalEpisodes?: number;
    status: WatchStatus;
  }) => {
    addToWatchlistMutation.mutate(data);
  };

  const handleEpisodeIncrement = (item: WatchlistItem) => {
    const newEpisodes = Math.min(
      item.watchedEpisodes + 1,
      item.totalEpisodes || item.watchedEpisodes + 1
    );
    
    const newStatus = item.totalEpisodes && newEpisodes >= item.totalEpisodes 
      ? 'completed' as WatchStatus
      : item.status;

    updateWatchlistMutation.mutate({
      id: item.id,
      watchedEpisodes: newEpisodes,
      status: newStatus,
    });
  };

  const getProgressPercentage = (item: WatchlistItem) => {
    if (!item.totalEpisodes) return 0;
    return (item.watchedEpisodes / item.totalEpisodes) * 100;
  };

  const groupedItems = watchlistData?.items.reduce((acc, item) => {
    if (!acc[item.status]) acc[item.status] = [];
    acc[item.status].push(item);
    return acc;
  }, {} as Record<WatchStatus, WatchlistItem[]>) || {};

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">Failed to load watchlist. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold anime-gradient-text">Anime Tracker</h1>
          <p className="text-purple-300 mt-2">Keep track of your anime journey</p>
        </div>
        <Button
          onClick={() => setAddToWatchlistOpen(true)}
          className="anime-gradient hover:opacity-90 shadow-lg"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Anime
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(groupedItems).map(([status, items]) => {
          const StatusIcon = statusIcons[status as WatchStatus];
          return (
            <Card key={status} className="glass-effect border-purple-500/20 p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${statusColors[status as WatchStatus]}`}>
                  <StatusIcon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-100">{items.length}</p>
                  <p className="text-sm text-purple-400 capitalize">
                    {status.replace('_', ' ')}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Watchlist */}
      <Tabs defaultValue="watching" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-slate-800/50 border border-purple-500/20">
          {Object.keys(statusIcons).map((status) => (
            <TabsTrigger
              key={status}
              value={status}
              className="data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-100"
            >
              {status.replace('_', ' ')}
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(groupedItems).map(([status, items]) => (
          <TabsContent key={status} value={status} className="space-y-4">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="glass-effect border-purple-500/20 p-6 animate-pulse">
                    <div className="space-y-4">
                      <div className="w-3/4 h-6 bg-purple-600/30 rounded" />
                      <div className="w-full h-2 bg-purple-600/20 rounded" />
                      <div className="flex justify-between">
                        <div className="w-20 h-4 bg-purple-600/20 rounded" />
                        <div className="w-16 h-4 bg-purple-600/20 rounded" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : items.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item) => (
                  <Card key={item.id} className="glass-effect border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                    <div className="p-6 space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-purple-100 line-clamp-2">
                            {item.animeTitle}
                          </h3>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge className={statusColors[item.status]}>
                              {item.status.replace('_', ' ')}
                            </Badge>
                            {item.rating && (
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                <span className="text-sm text-purple-300">{item.rating}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-purple-300">Progress</span>
                          <span className="text-purple-100">
                            {item.watchedEpisodes}/{item.totalEpisodes || '?'}
                          </span>
                        </div>
                        {item.totalEpisodes && (
                          <Progress
                            value={getProgressPercentage(item)}
                            className="h-2 bg-slate-700"
                          />
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleEpisodeIncrement(item)}
                          disabled={item.totalEpisodes ? item.watchedEpisodes >= item.totalEpisodes : false}
                          className="flex-1 anime-gradient hover:opacity-90 disabled:opacity-50"
                        >
                          <Play className="h-3 w-3 mr-1" />
                          +1 Episode
                        </Button>
                      </div>

                      {/* Notes */}
                      {item.notes && (
                        <p className="text-sm text-purple-400 italic line-clamp-2">
                          "{item.notes}"
                        </p>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 glass-effect rounded-lg">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full anime-gradient flex items-center justify-center">
                  <Book className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-purple-100 mb-2">
                  No anime in {status.replace('_', ' ')}
                </h3>
                <p className="text-purple-400 mb-4">
                  Add some anime to start tracking your progress!
                </p>
                <Button
                  onClick={() => setAddToWatchlistOpen(true)}
                  className="anime-gradient hover:opacity-90"
                >
                  Add Anime
                </Button>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>

      <AddToWatchlistDialog
        open={addToWatchlistOpen}
        onOpenChange={setAddToWatchlistOpen}
        onSubmit={handleAddToWatchlist}
      />
    </div>
  );
}
