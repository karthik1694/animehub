import { Search, Bell, Plus, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

interface HeaderProps {
  onMenuClick: () => void;
  isMobile: boolean;
}

export default function Header({ onMenuClick, isMobile }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass-effect border-b border-purple-500/20">
      <div className="flex items-center justify-between px-4 h-16">
        <div className="flex items-center gap-4">
          {isMobile && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onMenuClick}
              className="text-purple-300 hover:text-purple-100 hover:bg-purple-500/20"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full anime-gradient flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <h1 className="text-xl font-bold anime-gradient-text hidden sm:block">
              AnimeHub
            </h1>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 h-4 w-4" />
            <Input
              placeholder="Search anime, users, or posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-800/50 border-purple-500/30 text-purple-100 placeholder:text-purple-400 focus:border-cyan-400 focus:ring-cyan-400/20"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="anime-gradient hover:opacity-90 text-white font-medium"
          >
            <Plus className="h-4 w-4 mr-1" />
            {!isMobile && 'Create'}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-purple-300 hover:text-purple-100 hover:bg-purple-500/20 relative"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full animate-pulse" />
          </Button>
        </div>
      </div>
    </header>
  );
}
