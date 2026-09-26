import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { useEvents } from '../hooks/useEvents';
import StatusBadge from '../components/ui/StatusBadge';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { Event } from '../types';

const FEST_DAYS = [
  { date: '2026-09-25', label: 'Day 1', title: 'Sept 25' },
  { date: '2026-09-26', label: 'Day 2', title: 'Sept 26' },
  { date: '2026-09-27', label: 'Day 3', title: 'Sept 27' },
];

const typeColors: Record<string, string> = {
  individual: 'border-l-blue-400',
  group: 'border-l-emerald-400',
};

export default function SchedulePage() {
  const [activeDay, setActiveDay] = useState(() => {
    const now = new Date();
    const today =
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const index = FEST_DAYS.findIndex((day) => day.date === today);
    return index >= 0 ? index : 0;
  });
  const { data: events, loading, error, refetch } = useEvents();

  const dayEvents = useMemo(() => {
    const date = FEST_DAYS[activeDay].date;
    return events
      .filter((e) => e.date === date)
      .sort((a, b) => (a.start_time || '').localeCompare(b.start_time || ''));
  }, [events, activeDay]);

  // Group events by their start_time
  const grouped = useMemo(() => {
    const map = new Map<string, Event[]>();
    dayEvents.forEach((e) => {
      let displayTime = e.start_time || "TBD"
      if (displayTime !== "TBD") {
        const parsedTime = e.start_time.split(":").slice(0, 2).map((x) => Number(x));
        let suffix = "AM"
        if (parsedTime[0] > 12) {
          suffix = "PM"
          parsedTime[0] -= 12;
        }
        displayTime = `${parsedTime[0].toString().padStart(2, "0")}:${parsedTime[1].toString().padStart(2, "0")} ${suffix}`
      }

      if (!map.has(displayTime)) map.set(displayTime, []);
      map.get(displayTime)!.push(e);
    });
    return Array.from(map.entries());
  }, [dayEvents]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Header */}
      <title>Schedule - Kalika 2026, TKMCE</title>
      <div className="mb-8 animate-fadeInUp">
        <h1 className="font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">Schedule</h1>
        <p className="mt-1 text-sm text-kalika-cream/40">Three days of art, culture, and celebration</p>
      </div>

      {/* Day tabs */}
      <div className="mb-8 flex gap-2 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        {FEST_DAYS.map((day, i) => (
          <button
            key={day.date}
            onClick={() => setActiveDay(i)}
            className={`flex-1 rounded-xl border py-3 text-center transition-all sm:flex-none sm:px-8 ${activeDay === i
              ? 'border-kalika-gold/40 bg-kalika-gold/10 text-kalika-gold shadow-lg shadow-kalika-gold/5'
              : 'border-kalika-gold/10 bg-kalika-surface text-kalika-cream/50 hover:border-kalika-gold/20 hover:text-kalika-cream'
              }`}
          >
            <span className="block text-[10px] font-medium uppercase tracking-widest opacity-60">{day.label}</span>
            <span className="block text-sm font-semibold">{day.title}</span>
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="mb-6 flex flex-wrap gap-4 text-xs text-kalika-cream/40">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-blue-400" /> Individual
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" /> Group
        </span>
      </div>

      {/* Timeline */}
      {loading ? (
        <LoadingSpinner message="Loading schedule..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : dayEvents.length === 0 ? (
        <EmptyState title="No events scheduled" message="Events for this day haven't been added yet." />
      ) : (
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute bottom-0 left-[10px] top-0 w-px bg-kalika-gold/10 sm:left-[59px]" />

          <div className="space-y-5 sm:space-y-1">
            {grouped.map(([time, evts], groupIdx) => (
              <div
                key={time}
                className="relative flex min-w-0 flex-col gap-3 pl-7 sm:flex-row sm:gap-6 sm:pl-0"
              >
                {/* Time marker */}
                <div className="relative z-10 flex w-fit shrink-0 items-center sm:w-[80px] sm:flex-col">
                  <div className="rounded-lg border border-kalika-gold/20 bg-kalika-surface px-3 py-1.5 text-kalika-gold sm:w-full sm:py-2 sm:text-right">
                    <div className="font-bold text-sm sm:text-base">
                      {time.split(" ")[0]}
                    </div>
                    <div className="text-[10px] sm:text-xs">
                      {time.split(" ")[1]}
                    </div>
                  </div>
                </div>

                {/* Event cards */}
                <div className="min-w-0 flex-1 space-y-3 pb-1 sm:pb-6">
                  {evts.map((event, idx) => (
                    <Link
                      key={event.id}
                      to={`/events/${event.id}`}
                      className={`group block min-w-0 max-w-full overflow-hidden rounded-xl border border-kalika-gold/10 border-l-4 bg-kalika-surface p-3.5 transition-all hover:border-kalika-gold/25 hover:shadow-lg hover:shadow-kalika-gold/5 sm:p-4 ${typeColors[event.type] || "border-l-kalika-gold"
                        }`}
                      style={{
                        animationDelay: `${(groupIdx * 3 + idx) * 0.05}s`,
                      }}
                    >
                      {/* Event title + status */}
                      <div className="mb-2 space-y-2 sm:flex min-w-0 items-start gap-2">
                        <h3 className="min-w-0 flex-1 break-words font-serif font-semibold text-kalika-cream transition-colors group-hover:text-kalika-gold">
                          {event.name}
                        </h3>

                        <div className="shrink-0">
                          <StatusBadge status={event.status} spotRegistration={event.spot_registration_available} registrations_closed={event.registrations_closed} />
                        </div>
                      </div>

                      {/* Event details */}
                      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-xs text-kalika-cream/40">
                        <span className="flex min-w-0 max-w-full items-center gap-1">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            {event.start_time?.slice(0, 5)} –{" "}
                            {event.end_time?.slice(0, 5)}
                          </span>
                        </span>

                        <span className="flex min-w-0 max-w-full items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span className="break-words">{event.venue}</span>
                        </span>

                        <span className="shrink-0 rounded border border-kalika-gold/15 bg-kalika-gold/5 px-1.5 py-0.5 text-[10px] font-medium capitalize text-kalika-gold/70">
                          {event.type}
                        </span>

                        {event.spot_registration_available && (
                          <span className="shrink-0 rounded border border-kalika-warmgold/30 bg-kalika-warmgold/5 px-1.5 py-0.5 text-[10px] font-medium text-kalika-warmgold/70">
                            Spot Reg
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
