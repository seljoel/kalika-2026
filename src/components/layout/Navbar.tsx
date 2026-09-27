import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  // { to: '/events', label: 'Events' },
  // { to: '/schedule', label: 'Schedule' },
  // { to: '/results', label: 'Results' },
  // { to: '/leaderboard', label: 'Leaderboard' },
  // { to: '/announcements', label: 'Announcements' },
  // { to: '/guidelines', label: 'Guidelines' },
  // { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="glass-strong fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setMobileOpen(false)}>
          <img src="/pragathi-white-compressed.png" alt="Pragathi logo" className='h-10 opacity-90' />
          <img src="/logo-simple.png" alt="Kalika logo" className='h-10' />
          {/* <span className="font-serif text-xl font-bold tracking-wider text-kalika-gold transition-colors group-hover:text-kalika-cream sm:text-2xl">
            KALIKA
          </span>
          <span className="hidden rounded border border-kalika-gold/30 bg-kalika-gold/10 px-1.5 py-0.5 text-[10px] font-semibold text-kalika-gold sm:inline-block">
            2026
          </span> */}
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = link.to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                  ? 'text-kalika-gold'
                  : 'text-kalika-cream/60 hover:text-kalika-cream'
                  }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-kalika-gold" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-kalika-cream/70 transition-colors hover:text-kalika-gold md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="animate-fadeIn border-t border-kalika-gold/10 md:hidden">
          <div className="space-y-1 px-4 py-3">
            {navLinks.map((link) => {
              const isActive = link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${isActive
                    ? 'bg-kalika-gold/10 text-kalika-gold'
                    : 'text-kalika-cream/60 hover:bg-kalika-surface hover:text-kalika-cream'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
