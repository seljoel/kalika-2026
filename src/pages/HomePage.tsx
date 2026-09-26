import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Star,
  Trophy,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import CountdownTimer, { useFestPhase } from '../components/ui/CountdownTimer';
import ErrorState from '../components/ui/ErrorState';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Markd from '../components/ui/markd';
import StatusBadge from '../components/ui/StatusBadge';
import { useEvents } from '../hooks/useEvents';
import { useSupabaseQuery } from '../hooks/useSupabase';
import type { Announcement, Event, LeaderboardSummary } from '../types';

/* ─── Section wrapper ─── */
function Section({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: { to: string; label: string };
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-8 space-y-2 sm:flex sm:items-end sm:justify-between sm:gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-kalika-gold sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-kalika-cream/40">{subtitle}</p>}
        </div>
        {action && (
          <Link
            to={action.to}
            className="group flex items-center gap-1 text-sm font-medium text-kalika-gold/70 transition-colors hover:text-kalika-gold"
          >
            {action.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/* ─── Event Card ─── */
function EventCard({ event }: { event: Event }) {
  return (
    <Link
      to={`/events/${event.id}`}
      className="group flex min-w-0 w-full flex-col rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5 transition-all hover:border-kalika-gold/30 hover:shadow-lg hover:shadow-kalika-gold/5"
    >
      <div className="mb-3 flex min-w-0 items-start justify-between gap-2">
        <h3 className="min-w-0 flex-1 break-words font-serif text-lg font-semibold leading-snug text-kalika-cream transition-colors group-hover:text-kalika-gold">
          {event.name}
        </h3>

        <span className="shrink-0 rounded-md border border-kalika-gold/20 bg-kalika-gold/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-kalika-gold">
          {event.type}
        </span>
      </div>

      <StatusBadge
        status={event.status}
        spotRegistration={event.spot_registration_available}
        registrations_closed={event.registrations_closed}
        className="mb-3"
      />

      <div className="mt-auto flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-xs text-kalika-cream/40">
        <span className="flex shrink-0 items-center gap-1">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          {event.start_time?.slice(0, 5)} – {event.end_time?.slice(0, 5)}
        </span>

        <span className="flex min-w-0 items-center gap-1">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="min-w-0 break-words">{event.venue}</span>
        </span>
      </div>
    </Link>
  );
}

/* ─── Home Page ─── */
export default function HomePage() {
  const festPhase = useFestPhase();

  // Fetch data
  const { data: allEvents, loading: eventsLoading, error: eventsError, refetch: refetchEvents } =
    useEvents();

  const { data: announcements, loading: annLoading } =
    useSupabaseQuery<Announcement>('announcements', '*', (q) =>
      (q as any).order('is_pinned', { ascending: false }).order('created_at', { ascending: false }).limit(3)
    );

  const { data: leaderboard, loading: lbLoading } =
    useSupabaseQuery<LeaderboardSummary>('leaderboard_summary', '*', (q) =>
      (q as any).limit(5)
    );

  const ongoingEvents = allEvents.filter((e) => e.status === 'ongoing');
  const upcomingEvents = allEvents
    .filter((e) => e.status === 'upcoming')
    .sort((a, b) => `${a.date}${a.start_time}`.localeCompare(`${b.date}${b.start_time}`))
    .slice(0, 6);

  const totalEvents = allEvents.length;

  const maxPoints = leaderboard.length > 0 ? leaderboard[0]?.total_points || 1 : 1;

  const heroSubtitle =
    festPhase === 'post'
      ? 'Thank you for making KALIKA 2026 unforgettable!'
      : festPhase === 'live'
        ? 'The festival is happening now!'
        : 'September 25 – 27 \u00a0•\u00a0 Kollam, Kerala';

  return (
    <div>
      {/* ═══ HERO ═══ */}
      <title>Kalika 2026 — Arts Festival | TKM College of Engineering, Kollam</title>
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 text-center select-none">
        {/* Background effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(101,20,20,0.3)_0%,_transparent_70%)]" />
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-kalika-crimson/10 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-kalika-gold/5 blur-[100px]" />
        </div>

        <div className='h-screen w-auto absolute opacity-15'>
          <img src="/kathakali.png" alt="Kadhakali" className="w-full h-full object-cover object-center" />
        </div>

        {/* Content */}
        <div className="relative z-10 animate-fadeInUp">
          <img src="./logo-with-subtext.png" alt="Kalika logo" className='w-full mb-6' />

          {/* <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-kalika-gold/20 bg-kalika-gold/5 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-kalika-gold" />
            <span className="text-xs font-medium tracking-wider text-kalika-gold">
              ARTS FESTIVAL • TKM COLLEGE OF ENGINEERING
            </span>
          </div>

          <h1 className="mb-4 font-serif text-5xl font-black tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
            <span className="text-gradient-gold">KALIKA</span>
          </h1>
          <p className="mb-2 font-serif text-2xl font-semibold text-kalika-cream/80 sm:text-3xl">
            2026
          </p> */}
          <p className="mx-auto mb-10 max-w-lg text-sm text-kalika-cream/70 sm:text-lg">
            {heroSubtitle}
          </p>

          <CountdownTimer />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/events"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold px-6 py-3 text-sm font-semibold text-kalika-bg shadow-lg shadow-kalika-gold/20 transition-all hover:shadow-kalika-gold/40"
            >
              Explore Events
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/schedule"
              className="inline-flex items-center gap-2 rounded-lg border border-kalika-gold/30 bg-kalika-gold/5 px-6 py-3 text-sm font-semibold text-kalika-gold transition-all hover:bg-kalika-gold/10 hover:border-kalika-gold/50"
            >
              View Schedule
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 flex flex-col items-center gap-2 animate-float">
          <span className="text-[10px] uppercase tracking-widest text-kalika-cream/30">Scroll</span>
          <div className="h-8 w-5 rounded-full border border-kalika-cream/20 p-1">
            <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-kalika-gold/50" />
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <section className="border-y border-kalika-gold/10 bg-kalika-surface/50">
        <div className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-kalika-gold/10 py-8">
          {[
            { icon: CalendarDays, value: totalEvents, label: 'Events' },
            { icon: Users, value: '9', label: 'Departments' },
            { icon: Trophy, value: '3', label: 'Days' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-4">
              <stat.icon className="mb-1 h-5 w-5 text-kalika-gold/60" />
              <span className="font-serif text-2xl font-bold text-kalika-gold sm:text-3xl">
                {eventsLoading ? '–' : stat.value}
              </span>
              <span className="text-xs text-kalika-cream/40">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ HAPPENING NOW ═══ */}
      {eventsLoading ? (
        <LoadingSpinner message="Loading events..." />
      ) : eventsError ? (
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <ErrorState message={eventsError} onRetry={refetchEvents} />
        </div>
      ) : (
        <>
          {ongoingEvents.length > 0 && (
            <Section title="Happening Now" subtitle="Live events at the fest">
              <div className="stagger grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ongoingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </Section>
          )}

          {upcomingEvents.length > 0 && (
            <Section
              title="Up Next"
              subtitle="Coming up soon"
              action={{ to: '/events', label: 'View All Events' }}
            >
              <div className="stagger grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </Section>
          )}
        </>
      )}

      {/* ═══ LATEST ANNOUNCEMENTS ═══ */}
      <section className="border-t border-kalika-gold/10 bg-kalika-surface/30">
        <Section
          title="Latest Announcements"
          action={{ to: '/announcements', label: 'View All' }}
        >
          {annLoading ? (
            <LoadingSpinner message="Loading announcements..." />
          ) : announcements.length === 0 ? (
            <p className="text-sm text-kalika-cream/40">No announcements yet.</p>
          ) : (
            <div className="stagger space-y-3">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className={`rounded-xl border p-5 transition-colors ${ann.priority === 'urgent'
                    ? 'border-red-500/30 bg-red-500/5'
                    : ann.priority === 'important'
                      ? 'border-kalika-gold/30 bg-kalika-gold/5'
                      : 'border-kalika-gold/10 bg-kalika-surface'
                    }`}
                >
                  <div className="mb-1 flex items-center gap-2">
                    {ann.is_pinned && <Star className="h-3.5 w-3.5 fill-kalika-gold text-kalika-gold" />}
                    <h3 className="font-semibold text-kalika-cream">{ann.title}</h3>
                    {ann.priority !== 'normal' && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${ann.priority === 'urgent'
                          ? 'bg-red-500/10 text-red-400'
                          : 'bg-kalika-gold/10 text-kalika-gold'
                          }`}
                      >
                        {ann.priority}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-kalika-cream/50"><Markd content={ann.content} /></p>
                  <p className="mt-2 text-xs text-kalika-cream/30">
                    {new Date(ann.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Section>
      </section>

      <section
        style={{ fontFamily: "Noto Serif Malayalam" }}
        className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-kalika-surface/50"
      >
        {/* Background Kathakali */}
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-auto -translate-x-1/2 opacity-5
      [mask-image:linear-gradient(to_right,transparent_0%,black_50%,transparent_100%)]
      [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_50%,transparent_100%)]"
        >
          <img
            src="/kathakali.png"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Content */}
        <div
          className="relative mx-auto w-full max-w-2xl min-w-0 space-y-6 px-5 py-10 sm:px-8"
          style={{ overflowWrap: "anywhere" }}
        >
          <h2 className="text-2xl font-medium leading-relaxed text-kalika-gold sm:text-3xl">
            ആർട്സ് ക്ലബ്ബ് സെക്രട്ടറിയുടെ സന്ദേശം
          </h2>

          <p className="break-words text-base leading-relaxed">
            പ്രിയ സുഹൃത്തുക്കളെ,
          </p>

          <p className="break-words text-base leading-relaxed">
            കല എന്നത് വെറുമൊരു വിനോദമല്ല, മറിച്ച് വാക്കുകൾക്ക് വഴങ്ങാത്ത
            അനുഭവങ്ങൾക്ക് രൂപം നൽകുന്ന തീക്ഷ്ണമായൊരു ആവിഷ്‌കാരവും അനീതികൾക്കെതിരെയുള്ള
            അതിശക്തമായ വിപ്ലവത്തിന്റെ ശബ്ദവുമാണ്.{" "}
            <span className="text-xl font-semibold text-kalika-gold">
              &ldquo;കലിക&rdquo;
            </span>
            -യിലേക്ക് നമ്മൾ കാൽവെക്കുമ്പോൾ, വിരിയാൻ കാത്തുനിൽക്കുന്ന ഒരു പൂമൊട്ടിന്റെ
            ശാന്തതയ്ക്കപ്പുറം വ്യവസ്ഥിതികളെ ചോദ്യം ചെയ്യുന്ന വലിയൊരു മാറ്റത്തിന്റെ
            കൊടുങ്കാറ്റായി മാറാൻ നമ്മുടെ കലയ്ക്ക് സാധിക്കണം. നമ്മുടെ ഈ കാമ്പസ് വേദികൾ
            നിങ്ങളുടെ സർഗ്ഗാത്മകത അതിരുകൾ ലംഘിക്കുന്ന ഇടങ്ങളായി മാറട്ടെ എന്ന്
            ആശംസിച്ചുകൊണ്ടും, ഉള്ളിലെ കലയെ ജ്വലിപ്പിച്ചു നിർത്താൻ ആഹ്വാനം ചെയ്തുകൊണ്ടും
            കലോത്സവത്തിൽ മാറ്റുരയ്ക്കുന്ന എല്ലാ പ്രിയപ്പെട്ട മത്സരാർത്ഥികൾക്കും ഹൃദയം
            നിറഞ്ഞ വിജയാശംസകൾ നേരുന്നു!
          </p>

          <div className="space-y-0.5 text-right break-words">
            <p className="mb-3 italic">സ്നേഹത്തോടെ,</p>

            <p className="font-medium">ശ്രീ വിസ്മയ് രതീഷ് ആർ. പി.</p>
            <p className="font-medium">ആർട്സ് ക്ലബ്ബ് സെക്രട്ടറി</p>
            <p className="font-medium">പ്രഗതി കോളേജ് യൂണിയൻ</p>
            <p className="font-medium">കലിക 2026</p>
          </div>
        </div>
      </section>

      {/* ═══ LEADERBOARD PREVIEW ═══ */}
      <Section
        title="Leaderboard"
        subtitle="Department standings"
        action={{ to: '/leaderboard', label: 'Full Leaderboard' }}
      >
        {lbLoading ? (
          <LoadingSpinner message="Loading leaderboard..." />
        ) : leaderboard.length === 0 ? (
          <p className="text-sm text-kalika-cream/40">Leaderboard will appear once results are published.</p>
        ) : (
          <div className="stagger space-y-3">
            {leaderboard.map((dept, i) => (
              <Link
                key={dept.department_id}
                to="/leaderboard"
                className="group flex items-center gap-4 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-4 transition-all hover:border-kalika-gold/25"
              >
                {/* Rank */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-serif text-lg font-bold ${i === 0
                    ? 'bg-yellow-500/15 text-yellow-400'
                    : i === 1
                      ? 'bg-gray-300/10 text-gray-300'
                      : i === 2
                        ? 'bg-amber-700/15 text-amber-600'
                        : 'bg-kalika-cream/5 text-kalika-cream/40'
                    }`}
                >
                  {i + 1}
                </div>

                {/* Name + bar */}
                <div className="min-w-0 flex-1">
                  <p className="mb-1.5 text-sm font-semibold text-kalika-cream group-hover:text-kalika-gold transition-colors">
                    {dept.department_name}
                  </p>
                  <div className="h-1.5 w-full rounded-full bg-kalika-maroon">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-kalika-gold to-kalika-warmgold transition-all duration-700"
                      style={{ width: `${(dept.total_points / maxPoints) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Points */}
                <span className="shrink-0 font-serif text-lg font-bold text-kalika-gold">
                  {dept.total_points}
                </span>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
