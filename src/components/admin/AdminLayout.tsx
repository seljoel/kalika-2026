import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard,
  CalendarDays,
  Trophy,
  Megaphone,
  Users,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { to: '/admin/events', icon: CalendarDays, label: 'Events' },
  { to: '/admin/results', icon: Trophy, label: 'Results' },
  { to: '/admin/announcements', icon: Megaphone, label: 'Announcements' },
];

const superAdminItems = [
  { to: '/admin/admins', icon: Users, label: 'Manage Admins' },
];

export default function AdminLayout() {
  const { profile, signOut } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isSuperAdmin = profile?.role === 'super_admin';

  const allItems = isSuperAdmin ? [...navItems, ...superAdminItems] : navItems;

  function isActive(to: string, exact?: boolean) {
    return exact ? location.pathname === to : location.pathname.startsWith(to);
  }

  return (
    <div className="flex min-h-screen">
      {/* ═══ Sidebar ═══ */}
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-kalika-gold/10 bg-kalika-surface transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-kalika-gold/10 px-5">
          <Link to="/admin" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
            <span className="font-serif text-lg font-bold text-kalika-gold">KALIKA</span>
            <span className="rounded border border-kalika-crimson/40 bg-kalika-crimson/20 px-1.5 py-0.5 text-[9px] font-bold text-kalika-cream/80">
              ADMIN
            </span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="text-kalika-cream/40 lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {allItems.map((item) => {
            const active = isActive(item.to, (item as any).exact);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-kalika-gold/10 text-kalika-gold'
                    : 'text-kalika-cream/50 hover:bg-kalika-cream/5 hover:text-kalika-cream'
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                {item.label}
                {active && <ChevronRight className="ml-auto h-4 w-4 opacity-50" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom user section */}
        <div className="border-t border-kalika-gold/10 p-4">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-kalika-gold/10 text-xs font-bold text-kalika-gold">
              {profile?.email?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-kalika-cream/70">{profile?.email}</p>
              <p className="text-[10px] capitalize text-kalika-cream/30">
                {profile?.role?.replace('_', ' ')}
              </p>
            </div>
          </div>
          <button
            onClick={signOut}
            className="flex w-full items-center gap-2 rounded-lg border border-red-500/15 bg-red-500/5 px-3 py-2 text-xs font-medium text-red-400/80 transition-colors hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ═══ Main Area ═══ */}
      <div className="flex flex-1 flex-col">
        {/* Mobile header */}
        <header className="flex h-16 items-center gap-4 border-b border-kalika-gold/10 px-4 lg:hidden">
          <button onClick={() => setSidebarOpen(true)} className="text-kalika-cream/60">
            <Menu className="h-6 w-6" />
          </button>
          <span className="font-serif text-lg font-bold text-kalika-gold">KALIKA ADMIN</span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
