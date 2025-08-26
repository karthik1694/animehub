import { useState } from 'react';
import { Edit, Settings, Share, Trophy, Calendar, Heart, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const mockUser = {
  id: 'user123',
  username: 'otaku_master',
  displayName: 'Anime Master',
  bio: 'Passionate anime fan since 2010. Love shounen, slice of life, and everything in between! Currently watching 15 series.',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user123',
  coverImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=200&fit=crop',
  joinedDate: '2023-01-15',
  followers: 1234,
  following: 567,
  totalPosts: 89,
  totalReactions: 2456,
  favoriteGenres: ['Shounen', 'Slice of Life', 'Romance', 'Comedy'],
  badges: [
    { name: 'Early Adopter', icon: '🌟', color: 'bg-yellow-500/20 text-yellow-300' },
    { name: 'Active Member', icon: '🔥', color: 'bg-red-500/20 text-red-300' },
    { name: 'Discussion Leader', icon: '💬', color: 'bg-blue-500/20 text-blue-300' },
  ],
  stats: {
    animeWatched: 156,
    episodesWatched: 2847,
    hoursWatched: 1423,
    averageRating: 8.2,
  },
};

const mockPosts = [
  {
    id: 1,
    content: 'Just finished Attack on Titan final season and I\'m emotionally destroyed 😭 What an incredible journey!',
    createdAt: '2024-01-15T10:30:00Z',
    reactions: { like: 45, kawaii: 12, senpai: 8, lol: 3 },
    comments: 23,
  },
  {
    id: 2,
    content: 'Currently binge-watching Demon Slayer. The animation quality is absolutely insane! 🔥',
    createdAt: '2024-01-14T15:45:00Z',
    reactions: { like: 67, kawaii: 5, senpai: 15, lol: 2 },
    comments: 18,
  },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState('posts');

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  return (
    <div className="space-y-6">
      {/* Cover & Profile */}
      <Card className="glass-effect border-purple-500/20 overflow-hidden">
        {/* Cover Image */}
        <div className="relative h-48 bg-gradient-to-r from-purple-600 to-cyan-600">
          <img
            src={mockUser.coverImage}
            alt="Cover"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Edit Button */}
          <Button
            size="sm"
            variant="outline"
            className="absolute top-4 right-4 border-white/20 text-white hover:bg-white/10"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        </div>

        {/* Profile Info */}
        <div className="p-6">
          <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-16 md:-mt-12">
            {/* Avatar */}
            <Avatar className="h-24 w-24 ring-4 ring-slate-900 bg-slate-900">
              <AvatarImage src={mockUser.avatar} />
              <AvatarFallback className="bg-purple-600 text-white text-2xl">
                {mockUser.displayName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>

            {/* User Info */}
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-2xl font-bold text-purple-100">{mockUser.displayName}</h1>
                <p className="text-purple-400">@{mockUser.username}</p>
                <p className="text-purple-300 mt-2 leading-relaxed">{mockUser.bio}</p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4 text-purple-400" />
                  <span className="text-purple-300">
                    Joined {new Date(mockUser.joinedDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-purple-300">
                  <span className="font-semibold text-purple-100">{mockUser.followers}</span> followers
                </div>
                <div className="text-purple-300">
                  <span className="font-semibold text-purple-100">{mockUser.following}</span> following
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {mockUser.badges.map((badge) => (
                  <Badge key={badge.name} className={badge.color}>
                    <span className="mr-1">{badge.icon}</span>
                    {badge.name}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-purple-500/30 text-purple-300">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="border-purple-500/30 text-purple-300">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glass-effect border-purple-500/20 p-4">
          <div className="text-center">
            <p className="text-2xl font-bold anime-gradient-text">{mockUser.stats.animeWatched}</p>
            <p className="text-sm text-purple-400">Anime Watched</p>
          </div>
        </Card>
        <Card className="glass-effect border-purple-500/20 p-4">
          <div className="text-center">
            <p className="text-2xl font-bold anime-gradient-text">{mockUser.stats.episodesWatched}</p>
            <p className="text-sm text-purple-400">Episodes</p>
          </div>
        </Card>
        <Card className="glass-effect border-purple-500/20 p-4">
          <div className="text-center">
            <p className="text-2xl font-bold anime-gradient-text">{mockUser.stats.hoursWatched}</p>
            <p className="text-sm text-purple-400">Hours Watched</p>
          </div>
        </Card>
        <Card className="glass-effect border-purple-500/20 p-4">
          <div className="text-center">
            <p className="text-2xl font-bold anime-gradient-text">{mockUser.stats.averageRating}</p>
            <p className="text-sm text-purple-400">Avg Rating</p>
          </div>
        </Card>
      </div>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-slate-800/50 border border-purple-500/20">
          <TabsTrigger value="posts" className="data-[state=active]:bg-purple-600/30">
            Posts ({mockUser.totalPosts})
          </TabsTrigger>
          <TabsTrigger value="favorites" className="data-[state=active]:bg-purple-600/30">
            Favorites
          </TabsTrigger>
          <TabsTrigger value="reviews" className="data-[state=active]:bg-purple-600/30">
            Reviews
          </TabsTrigger>
          <TabsTrigger value="activity" className="data-[state=active]:bg-purple-600/30">
            Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-4">
          {mockPosts.map((post) => (
            <Card key={post.id} className="glass-effect border-purple-500/20 p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={mockUser.avatar} />
                    <AvatarFallback className="bg-purple-600 text-white text-sm">
                      {mockUser.displayName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-purple-100">{mockUser.displayName}</p>
                    <p className="text-sm text-purple-400">{formatTimeAgo(post.createdAt)}</p>
                  </div>
                </div>
                
                <p className="text-purple-100 leading-relaxed">{post.content}</p>
                
                <div className="flex items-center justify-between pt-2 border-t border-purple-500/20">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4 text-red-400" />
                      <span className="text-sm text-purple-300">
                        {Object.values(post.reactions).reduce((a, b) => a + b, 0)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4 text-purple-400" />
                      <span className="text-sm text-purple-300">{post.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="favorites" className="space-y-4">
          <div className="text-center py-12 glass-effect rounded-lg">
            <Trophy className="h-16 w-16 mx-auto mb-4 text-purple-400" />
            <h3 className="text-xl font-semibold text-purple-100 mb-2">Favorite Anime</h3>
            <p className="text-purple-400">Your favorite anime will appear here</p>
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-4">
          <div className="text-center py-12 glass-effect rounded-lg">
            <MessageCircle className="h-16 w-16 mx-auto mb-4 text-purple-400" />
            <h3 className="text-xl font-semibold text-purple-100 mb-2">Reviews</h3>
            <p className="text-purple-400">Your anime reviews will appear here</p>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <div className="text-center py-12 glass-effect rounded-lg">
            <Calendar className="h-16 w-16 mx-auto mb-4 text-purple-400" />
            <h3 className="text-xl font-semibold text-purple-100 mb-2">Recent Activity</h3>
            <p className="text-purple-400">Your recent activity will appear here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
