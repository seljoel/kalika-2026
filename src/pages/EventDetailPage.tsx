import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Users, Phone, User, Award, Zap } from 'lucide-react';
import { useSupabaseSingle, useSupabaseQuery } from '../hooks/useSupabase';
import StatusBadge from '../components/ui/StatusBadge';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import type { Event, Result } from '../types';

const medalColors: Record<number, { bg: string; text: string; label: string }> = {
  1: { bg: 'bg-yellow-500/15 border-yellow-500/30', text: 'text-yellow-400', label: '1st Place' },
  2: { bg: 'bg-gray-300/10 border-gray-400/20', text: 'text-gray-300', label: '2nd Place' },
  3: { bg: 'bg-amber-700/15 border-amber-700/25', text: 'text-amber-600', label: '3rd Place' },
};

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: event, loading, error } = useSupabaseSingle<Event>('events', id);
  const { data: results } = useSupabaseQuery<Result>(
    'results',
    '*',
    (q) => (q as any).eq('event_id', Number(id)).order('position', { ascending: true }),
    [id]
  );

  if (loading) return <LoadingSpinner fullPage message="Loading event details..." />;
  if (error) return <div className="mx-auto max-w-3xl px-4 py-20"><ErrorState message={error} /></div>;
  if (!event) return <div className="mx-auto max-w-3xl px-4 py-20"><ErrorState message="Event not found." /></div>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {/* Back */}
      <Link
        to="/events"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-kalika-cream/40 transition-colors hover:text-kalika-gold"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Events
      </Link>

      {/* Header */}
      <div className="mb-8 animate-fadeInUp">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-kalika-gold/20 bg-kalika-gold/5 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-kalika-gold">
            {event.type}
          </span>
          <StatusBadge status={event.status} spotRegistration={event.spot_registration} />
        </div>
        <h1 className="font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">{event.name}</h1>
      </div>

      {/* Details grid */}
      <div className="mb-8 grid gap-3 sm:grid-cols-2 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        {[
          { icon: CalendarIcon, label: 'Date', value: formatDate(event.date) },
          { icon: Clock, label: 'Time', value: `${event.start_time?.slice(0, 5)} – ${event.end_time?.slice(0, 5)}` },
          { icon: MapPin, label: 'Venue', value: event.venue },
          ...(event.max_participants ? [{ icon: Users, label: 'Max Participants', value: `${event.max_participants}` }] : []),
          ...(event.spot_registration ? [{ icon: Zap, label: 'Spot Registration', value: 'Available' }] : []),
        ].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-4"
          >
            <div className="rounded-lg bg-kalika-gold/10 p-2">
              <item.icon className="h-4 w-4 text-kalika-gold" />
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-widest text-kalika-cream/30">{item.label}</p>
              <p className="text-sm font-medium text-kalika-cream">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      {event.description && (
        <div className="mb-8 animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
          <h2 className="mb-3 font-serif text-lg font-semibold text-kalika-cream">About</h2>
          <p className="leading-relaxed text-sm text-kalika-cream/60">{event.description}</p>
        </div>
      )}

      {/* Rules */}
      {event.rules && (
        <div className="mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <h2 className="mb-3 font-serif text-lg font-semibold text-kalika-cream">Rules</h2>
          <div className="rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-kalika-cream/60">{event.rules}</p>
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="mb-8 animate-fadeInUp" style={{ animationDelay: '0.25s' }}>
          <h2 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-kalika-cream">
            <Award className="h-5 w-5 text-kalika-gold" />
            Results
          </h2>
          <div className="space-y-3">
            {results.map((result) => {
              const medal = medalColors[result.position];
              return (
                <div
                  key={result.id}
                  className={`flex items-center gap-3 rounded-xl border p-4 sm:gap-4 ${
                    medal ? medal.bg : 'border-kalika-gold/10 bg-kalika-surface'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-serif text-lg font-bold sm:h-12 sm:w-12 sm:text-xl ${
                      medal ? medal.text : 'text-kalika-cream/40'
                    }`}
                  >
                    #{result.position}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-kalika-cream">
                      {event.type === 'group' ? result.participant_name : result.participant_name}
                    </p>
                    <p className="text-xs text-kalika-cream/40">
                      {medal ? medal.label : `Position ${result.position}`}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="font-serif text-lg font-bold text-kalika-gold">{result.points}</span>
                    <p className="text-[10px] text-kalika-cream/30">points</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Coordinator */}
      {event.coordinator_name && (
        <div className="animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <h2 className="mb-3 font-serif text-lg font-semibold text-kalika-cream">Coordinator</h2>
          <div className="flex items-center gap-4 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-kalika-gold/10">
              <User className="h-6 w-6 text-kalika-gold" />
            </div>
            <div>
              <p className="font-semibold text-kalika-cream">{event.coordinator_name}</p>
              {event.coordinator_phone && (
                <a
                  href={`tel:${event.coordinator_phone}`}
                  className="mt-0.5 flex items-center gap-1 text-sm text-kalika-gold/70 transition-colors hover:text-kalika-gold"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {event.coordinator_phone}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── helpers ─── */
function CalendarIcon(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M8 2v4M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  );
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}
