import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/results', label: 'Results' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/announcements', label: 'Announcements' },
  { to: '/guidelines', label: 'Guidelines' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="glass-strong fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6">

        {/* Kalika Logo - Left */}
        <Link
          to="/"
          className="flex items-center"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/logo-simple.png"
            alt="Kalika logo"
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Links - Center */}
        <div className="hidden flex-1 items-center justify-end gap-1 pr-8 md:flex">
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

        {/* Pragathi Logo - Right */}
        <div className="hidden items-center md:flex">
          <img
            src="/pragathi-white-compressed.png"
            alt="Pragathi logo"
            className="h-10 w-auto"
          />
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="ml-auto inline-flex items-center justify-center rounded-lg p-2 text-kalika-cream/70 transition-colors hover:text-kalika-gold md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

    </nav>
  );
}
