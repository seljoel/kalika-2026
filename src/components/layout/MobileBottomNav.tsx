import { Link, useLocation } from 'react-router-dom';
import { Home, CalendarDays, Trophy, BarChart3, Megaphone } from 'lucide-react';

const tabs = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/events', icon: CalendarDays, label: 'Events' },
  { to: '/results', icon: Trophy, label: 'Results' },
  { to: '/leaderboard', icon: BarChart3, label: 'Board' },
  { to: '/announcements', icon: Megaphone, label: 'News' },
];

export default function MobileBottomNav() {
  const location = useLocation();

  return (
    <nav className="glass-strong fixed inset-x-0 bottom-0 z-50 border-t border-kalika-gold/10 md:hidden">
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around">
        {tabs.map((tab) => {
          const isActive = tab.to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(tab.to);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${
                isActive ? 'text-kalika-gold' : 'text-kalika-cream/40'
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {isActive && (
                  <span className="absolute -top-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-kalika-gold" />
                )}
              </div>
              <span className="text-[10px] font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
      {/* safe area for iOS */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
