import { Megaphone, Star } from 'lucide-react';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Markd from '../components/ui/markd';
import { useSupabaseQuery } from '../hooks/useSupabase';
import type { Announcement } from '../types';

const priorityStyles: Record<string, { border: string; badge: string }> = {
  urgent: {
    border: 'border-red-500/30 bg-red-500/5',
    badge: 'bg-red-500/10 text-red-400',
  },
  important: {
    border: 'border-kalika-gold/30 bg-kalika-gold/5',
    badge: 'bg-kalika-gold/10 text-kalika-gold',
  },
  normal: {
    border: 'border-kalika-gold/10 bg-kalika-surface',
    badge: '',
  },
};

export default function AnnouncementsPage() {
  const { data: announcements, loading, error, refetch } = useSupabaseQuery<Announcement>(
    'announcements',
    '*',
    (q) => (q as any).order('is_pinned', { ascending: false }).order('created_at', { ascending: false })
  );

  const pinned = announcements.filter((a) => a.is_pinned);
  const rest = announcements.filter((a) => !a.is_pinned);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <title>Announcements - Kalika 2026, TKMCE</title>
      {/* Header */}
      <div className="mb-8 animate-fadeInUp">
        <h1 className="flex items-center gap-3 font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">
          <Megaphone className="h-8 w-8" />
          Announcements
        </h1>
        <p className="mt-1 text-sm text-kalika-cream/40">Stay updated with the latest news from KALIKA 2026</p>
      </div>

      {loading ? (
        <LoadingSpinner message="Loading announcements..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : announcements.length === 0 ? (
        <EmptyState title="No announcements" message="Check back soon for updates." />
      ) : (
        <div className="space-y-8">
          {/* Pinned */}
          {pinned.length > 0 && (
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kalika-gold/60">
                <Star className="h-3.5 w-3.5 fill-kalika-gold text-kalika-gold" />
                Pinned
              </h2>
              <div className="stagger space-y-3">
                {pinned.map((ann) => (
                  <AnnouncementCard key={ann.id} announcement={ann} />
                ))}
              </div>
            </div>
          )}

          {/* All others */}
          {rest.length > 0 && (
            <div>
              {pinned.length > 0 && (
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-kalika-cream/30">
                  All Announcements
                </h2>
              )}
              <div className="stagger space-y-3">
                {rest.map((ann) => (
                  <AnnouncementCard key={ann.id} announcement={ann} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AnnouncementCard({ announcement: ann }: { announcement: Announcement }) {
  const style = priorityStyles[ann.priority] || priorityStyles.normal;

  return (
    <div className={`rounded-xl border p-5 ${style.border}`}>
      <div className="mb-2 flex items-center gap-2">
        {ann.is_pinned && <Star className="h-3.5 w-3.5 shrink-0 fill-kalika-gold text-kalika-gold" />}
        <h3 className="font-semibold text-kalika-cream">{ann.title}</h3>
        {ann.priority !== 'normal' && (
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${style.badge}`}>
            {ann.priority}
          </span>
        )}
      </div>
      <p className="text-sm leading-relaxed text-kalika-cream/55"><Markd content={ann.content} /></p>
      <p className="mt-3 text-xs text-kalika-cream/25">
        {new Date(ann.created_at).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </p>
    </div>
  );
}
