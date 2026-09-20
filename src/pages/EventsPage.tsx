import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Clock, MapPin, X } from 'lucide-react';
import { useSupabaseQuery } from '../hooks/useSupabase';
import StatusBadge from '../components/ui/StatusBadge';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { Event, EventType, EventStatus } from '../types';

const eventTypes: EventType[] = ['individual', 'group', 'stage'];
const eventStatuses: EventStatus[] = ['upcoming', 'ongoing', 'completed'];

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<EventType | null>(null);
  const [statusFilter, setStatusFilter] = useState<EventStatus | null>(null);
  const [spotFilter, setSpotFilter] = useState(false);

  const { data: events, loading, error, refetch } = useSupabaseQuery<Event>('events');

  const filtered = useMemo(() => {
    let result = events;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.venue.toLowerCase().includes(q) ||
          e.description?.toLowerCase().includes(q)
      );
    }
    if (typeFilter) result = result.filter((e) => e.type === typeFilter);
    if (statusFilter) result = result.filter((e) => e.status === statusFilter);
    if (spotFilter) result = result.filter((e) => e.spot_registration);

    return result.sort((a, b) => `${a.date}${a.start_time}`.localeCompare(`${b.date}${b.start_time}`));
  }, [events, search, typeFilter, statusFilter, spotFilter]);

  const hasFilters = search || typeFilter || statusFilter || spotFilter;

  function clearFilters() {
    setSearch('');
    setTypeFilter(null);
    setStatusFilter(null);
    setSpotFilter(false);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 animate-fadeInUp">
        <h1 className="font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">Events</h1>
        <p className="mt-1 text-sm text-kalika-cream/40">Explore all events across three days of celebration</p>
      </div>

      {/* Search + Filters */}
      <div className="mb-8 space-y-4 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-kalika-cream/30" />
          <input
            type="text"
            placeholder="Search events by name, venue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-kalika-gold/15 bg-kalika-surface py-3 pl-11 pr-4 text-sm text-kalika-cream placeholder-kalika-cream/30 outline-none transition-colors focus:border-kalika-gold/40 focus:ring-1 focus:ring-kalika-gold/20"
          />
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-kalika-cream/30" />

          {/* Type filters */}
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

          <div className="h-5 w-px bg-kalika-gold/10" />

          {/* Status filters */}
          {eventStatuses.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? null : status)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition-all ${
                statusFilter === status
                  ? 'border-kalika-gold/50 bg-kalika-gold/15 text-kalika-gold'
                  : 'border-kalika-gold/10 bg-kalika-surface text-kalika-cream/50 hover:border-kalika-gold/25 hover:text-kalika-cream'
              }`}
            >
              {status}
            </button>
          ))}

          <div className="h-5 w-px bg-kalika-gold/10" />

          {/* Spot registration */}
          <button
            onClick={() => setSpotFilter(!spotFilter)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
              spotFilter
                ? 'border-kalika-warmgold/50 bg-kalika-warmgold/15 text-kalika-warmgold'
                : 'border-kalika-gold/10 bg-kalika-surface text-kalika-cream/50 hover:border-kalika-gold/25 hover:text-kalika-cream'
            }`}
          >
            Spot Reg
          </button>

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-full border border-red-500/20 bg-red-500/5 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <LoadingSpinner message="Loading events..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No events found"
          message={hasFilters ? 'Try adjusting your filters.' : 'Events will appear here once added.'}
        />
      ) : (
        <>
          <p className="mb-4 text-xs text-kalika-cream/30">
            {filtered.length} event{filtered.length !== 1 ? 's' : ''} found
          </p>
          <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <Link
                key={event.id}
                to={`/events/${event.id}`}
                className="group flex flex-col rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5 transition-all hover:border-kalika-gold/30 hover:shadow-lg hover:shadow-kalika-gold/5"
              >
                <div className="mb-3 flex items-start justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-kalika-cream transition-colors group-hover:text-kalika-gold">
                    {event.name}
                  </h3>
                  <span className="shrink-0 rounded-md border border-kalika-gold/20 bg-kalika-gold/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-kalika-gold">
                    {event.type}
                  </span>
                </div>
                <StatusBadge status={event.status} spotRegistration={event.spot_registration} className="mb-3" />
                {event.description && (
                  <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-kalika-cream/40">
                    {event.description}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-3 text-xs text-kalika-cream/40">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {event.start_time?.slice(0, 5)} – {event.end_time?.slice(0, 5)}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {event.venue}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
