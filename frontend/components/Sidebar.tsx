import { Link, useLocation } from 'react-router-dom';
import { Home, Users, BookOpen, User, TrendingUp, Calendar, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Arc Channels', href: '/arcs', icon: Users },
  { name: 'Tracker', href: '/tracker', icon: BookOpen },
  { name: 'Profile', href: '/profile', icon: User },
];

const trending = [
  'Attack on Titan',
  'Demon Slayer',
  'Jujutsu Kaisen',
  'One Piece',
  'Naruto',
];

export default function Sidebar({ className }: SidebarProps) {
  const location = useLocation();

  return (
    <aside className={cn("glass-effect border-r border-purple-500/20 overflow-y-auto", className)}>
      <div className="p-6 space-y-8">
        {/* Navigation */}
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200",
                  isActive
                    ? "anime-gradient text-white shadow-lg"
                    : "text-purple-300 hover:text-purple-100 hover:bg-purple-500/20"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Trending Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-purple-300">
            <TrendingUp className="h-4 w-4" />
            <h3 className="font-semibold">Trending Anime</h3>
          </div>
          <div className="space-y-2">
            {trending.map((anime) => (
              <button
                key={anime}
                className="block w-full text-left px-3 py-2 text-sm text-purple-400 hover:text-purple-200 hover:bg-purple-500/10 rounded-lg transition-colors"
              >
                #{anime}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-purple-300">
            <Calendar className="h-4 w-4" />
            <h3 className="font-semibold">Quick Actions</h3>
          </div>
          <div className="space-y-2">
            <button className="flex items-center gap-2 w-full text-left px-3 py-2 text-sm text-purple-400 hover:text-purple-200 hover:bg-purple-500/10 rounded-lg transition-colors">
              <MessageCircle className="h-4 w-4" />
              Join Chat Room
            </button>
            <button className="flex items-center gap-2 w-full text-left px-3 py-2 text-sm text-purple-400 hover:text-purple-200 hover:bg-purple-500/10 rounded-lg transition-colors">
              <Calendar className="h-4 w-4" />
              Upcoming Releases
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
