import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const quickLinks = [
  { to: '/events', label: 'Events' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/results', label: 'Results' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/announcements', label: 'Announcements' },
  { to: '/guidelines', label: 'Guidelines' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-kalika-gold/10 bg-kalika-maroon/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Branding */}
          <div>
            <h3 className="mb-3 font-serif text-2xl font-bold text-kalika-gold">KALIKA 2026</h3>
            <p className="text-sm leading-relaxed text-kalika-cream/50">
              The Arts Festival of TKM College of Engineering, Kollam.
              Three days of art, culture, and celebration.
            </p>
            <p className="mt-3 text-sm text-kalika-cream/40">
              September 25 – 27, 2026
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-kalika-gold/70">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-kalika-cream/50 transition-colors hover:text-kalika-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* College Info */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-kalika-gold/70">
              TKM College of Engineering
            </h4>
            <p className="text-sm leading-relaxed text-kalika-cream/50">
              Karicode, Kollam<br />
              Kerala, India – 691005
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-kalika-gold/20 bg-kalika-gold/5 p-2 text-kalika-cream/40 transition-all hover:border-kalika-gold/40 hover:text-kalika-gold"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-kalika-gold/20 bg-kalika-gold/5 p-2 text-kalika-cream/40 transition-all hover:border-kalika-gold/40 hover:text-kalika-gold"
                aria-label="YouTube"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-kalika-gold/10 pt-6 sm:flex-row">
          <p className="text-xs text-kalika-cream/30">
            © 2026 KALIKA — TKM College of Engineering. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-xs text-kalika-cream/30">
            Made with <Heart className="h-3 w-3 text-red-400" /> by TKM students
          </p>
        </div>
      </div>
    </footer>
  );
}
