import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Award, Trophy, X } from 'lucide-react';
import { useSupabaseQuery } from '../hooks/useSupabase';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { EventType, ResultWithEvent } from '../types';

const eventTypes: EventType[] = ['individual', 'group', 'stage'];

const medalEmoji: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };
const medalColors: Record<number, string> = {
  1: 'border-yellow-500/30 bg-yellow-500/5',
  2: 'border-gray-400/20 bg-gray-300/5',
  3: 'border-amber-700/25 bg-amber-700/5',
};

export default function ResultsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<EventType | null>(null);

  // Fetch results joined with event name and type
  const { data: results, loading, error, refetch } = useSupabaseQuery<ResultWithEvent>(
    'results',
    '*, events(id, name, type)',
    (q) => (q as any).order('event_id').order('position', { ascending: true })
  );

  // Group results by event
  const grouped = useMemo(() => {
    const map = new Map<number, { eventName: string; eventType: string; results: ResultWithEvent[] }>();

    results.forEach((r) => {
      const eventId = r.event_id;
      const eventName = r.events?.name || `Event #${eventId}`;
      const eventType = r.events?.type || '';

      // Apply filters
      if (typeFilter && eventType !== typeFilter) return;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (!eventName.toLowerCase().includes(q) && !r.participant_name.toLowerCase().includes(q)) return;
      }

      if (!map.has(eventId)) {
        map.set(eventId, { eventName, eventType, results: [] });
      }
      map.get(eventId)!.results.push(r);
    });

    return Array.from(map.entries());
  }, [results, search, typeFilter]);

  const hasFilters = search || typeFilter;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 animate-fadeInUp">
        <h1 className="flex items-center gap-3 font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">
          <Trophy className="h-8 w-8" />
          Results
        </h1>
        <p className="mt-1 text-sm text-kalika-cream/40">Published event results and winners</p>
      </div>

      {/* Search + Filters */}
      <div className="mb-8 space-y-4 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-kalika-cream/30" />
          <input
            type="text"
            placeholder="Search by event or participant name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-kalika-gold/15 bg-kalika-surface py-3 pl-11 pr-4 text-sm text-kalika-cream placeholder-kalika-cream/30 outline-none transition-colors focus:border-kalika-gold/40 focus:ring-1 focus:ring-kalika-gold/20"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {eventTypes.map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(typeFilter === type ? null : type)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition-all ${
                typeFilter === type
                  ? 'border-kalika-gold/50 bg-kalika-gold/15 text-kalika-gold'
                  : 'border-kalika-gold/10 bg-kalika-surface text-kalika-cream/50 hover:border-kalika-gold/25 hover:text-kalika-cream'
              }`}
            >
              {type}
            </button>
          ))}
          {hasFilters && (
            <button
              onClick={() => { setSearch(''); setTypeFilter(null); }}
              className="inline-flex items-center gap-1 rounded-full border border-red-500/20 bg-red-500/5 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10"
            >
              <X className="h-3 w-3" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <LoadingSpinner message="Loading results..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : grouped.length === 0 ? (
        <EmptyState
          title="No results published"
          message={hasFilters ? 'Try adjusting your filters.' : 'Results will appear once events are completed.'}
          icon={<Award className="h-10 w-10 text-kalika-gold/40" />}
        />
      ) : (
        <div className="stagger space-y-6">
          {grouped.map(([eventId, { eventName, eventType, results: eventResults }]) => (
            <div key={eventId} className="rounded-xl border border-kalika-gold/10 bg-kalika-surface overflow-hidden">
              {/* Event header */}
              <Link
                to={`/events/${eventId}`}
                className="flex items-center justify-between border-b border-kalika-gold/10 px-5 py-4 transition-colors hover:bg-kalika-gold/5"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-kalika-cream">{eventName}</h3>
                  <span className="text-xs capitalize text-kalika-cream/40">{eventType}</span>
                </div>
                <Award className="h-5 w-5 text-kalika-gold/50" />
              </Link>

              {/* Podium */}
              <div className="divide-y divide-kalika-gold/5">
                {eventResults.map((r) => (
                  <div
                    key={r.id}
                    className={`flex items-center gap-4 px-5 py-3 ${
                      medalColors[r.position] || ''
                    }`}
                  >
                    <span className="text-xl">{medalEmoji[r.position] || `#${r.position}`}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-kalika-cream">
                        {eventType === 'group' ? `${r.participant_name}` : r.participant_name}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="font-serif font-bold text-kalika-gold">{r.points}</span>
                      <span className="ml-1 text-[10px] text-kalika-cream/30">pts</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
