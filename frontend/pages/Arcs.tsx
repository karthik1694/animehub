import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Users, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import CreateArcDialog from '../components/CreateArcDialog';
import backend from '~backend/client';
import type { Arc } from '~backend/arcs/types';

export default function Arcs() {
  const [createArcOpen, setCreateArcOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: arcsData, isLoading, error } = useQuery({
    queryKey: ['arcs'],
    queryFn: () => backend.arcs.listArcs(),
  });

  const createArcMutation = useMutation({
    mutationFn: backend.arcs.createArc,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['arcs'] });
      toast({
        title: "Arc created!",
        description: "Your new Arc channel is ready for discussions.",
      });
    },
    onError: (error) => {
      console.error('Failed to create arc:', error);
      toast({
        title: "Error",
        description: "Failed to create Arc. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreateArc = (data: {
    name: string;
    description?: string;
    animeTitle: string;
    coverImageUrl?: string;
  }) => {
    createArcMutation.mutate(data);
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">Failed to load Arc channels. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold anime-gradient-text">Arc Channels</h1>
          <p className="text-purple-300 mt-2">Join discussions about your favorite anime</p>
        </div>
        <Button
          onClick={() => setCreateArcOpen(true)}
          className="anime-gradient hover:opacity-90 shadow-lg"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Arc
        </Button>
      </div>

      {/* Arcs Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="glass-effect border-purple-500/20 p-6 animate-pulse">
              <div className="space-y-4">
                <div className="w-full h-32 bg-purple-600/30 rounded-lg" />
                <div className="space-y-2">
                  <div className="w-3/4 h-6 bg-purple-600/30 rounded" />
                  <div className="w-1/2 h-4 bg-purple-600/20 rounded" />
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-4 bg-purple-600/20 rounded" />
                  <div className="w-20 h-4 bg-purple-600/20 rounded" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {arcsData?.arcs.map((arc) => (
            <Link key={arc.id} to={`/arcs/${arc.id}`}>
              <Card className="glass-effect border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 overflow-hidden group cursor-pointer">
                <div className="relative">
                  {arc.coverImageUrl ? (
                    <img
                      src={arc.coverImageUrl}
                      alt={arc.name}
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-32 anime-gradient flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">
                        {arc.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge className="absolute top-2 right-2 bg-purple-600/80 text-white">
                    {arc.animeTitle}
                  </Badge>
                </div>
                
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-purple-100 group-hover:text-white transition-colors">
                      {arc.name}
                    </h3>
                    {arc.description && (
                      <p className="text-sm text-purple-400 mt-1 line-clamp-2">
                        {arc.description}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-purple-400">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{arc.memberCount} members</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>Active</span>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {arcsData?.arcs.length === 0 && !isLoading && (
        <div className="text-center py-12 glass-effect rounded-lg">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full anime-gradient flex items-center justify-center">
            <Users className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-purple-100 mb-2">No Arc channels yet</h3>
          <p className="text-purple-400 mb-4">Create the first Arc channel for anime discussions!</p>
          <Button
            onClick={() => setCreateArcOpen(true)}
            className="anime-gradient hover:opacity-90"
          >
            Create First Arc
          </Button>
        </div>
      )}

      <CreateArcDialog
        open={createArcOpen}
        onOpenChange={setCreateArcOpen}
        onSubmit={handleCreateArc}
      />
    </div>
  );
}
