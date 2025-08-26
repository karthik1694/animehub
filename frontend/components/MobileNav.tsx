import { Link, useLocation } from 'react-router-dom';
import { Home, Users, BookOpen, User, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Arcs', href: '/arcs', icon: Users },
  { name: 'Upload', href: '/upload', icon: Plus, isSpecial: true },
  { name: 'Tracker', href: '/tracker', icon: BookOpen },
  { name: 'Profile', href: '/profile', icon: User },
];

export default function MobileNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass-effect border-t border-purple-500/20">
      <div className="flex items-center justify-around px-2 py-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          const isSpecial = item.isSpecial;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 min-w-0",
                isSpecial
                  ? "anime-gradient text-white shadow-lg scale-110"
                  : isActive
                  ? "text-purple-300 bg-purple-500/20"
                  : "text-purple-400 hover:text-purple-200"
              )}
            >
              <item.icon className={cn("h-5 w-5", isSpecial && "h-6 w-6")} />
              <span className="text-xs font-medium truncate">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
