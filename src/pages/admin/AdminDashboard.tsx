import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Trophy,
  Megaphone,
  Plus,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { useEvents } from '../../hooks/useEvents';
import { useSupabaseQuery } from '../../hooks/useSupabase';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import type { Event, Announcement } from '../../types';

export default function AdminDashboard() {
  const { data: events, loading: evLoading } = useEvents();
  const { data: announcements, loading: annLoading } = useSupabaseQuery<Announcement>(
    'announcements',
    '*',
    (q) => (q as any).order('created_at', { ascending: false }).limit(5)
  );

  const loading = evLoading || annLoading;

  // Compute stats
  const totalEvents = events.length;
  const completedWithoutResults = events.filter((e) => e.status === 'results_pending' || e.status === 'results_published').length;
  const activeAnnouncements = announcements.length;

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;

  const stats = [
    {
      label: 'Total Events',
      value: totalEvents,
      icon: CalendarDays,
      color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
      to: '/admin/events',
    },
    {
      label: 'Events Done',
      value: completedWithoutResults,
      icon: Trophy,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      to: '/admin/results',
    },
    {
      label: 'Announcements',
      value: activeAnnouncements,
      icon: Megaphone,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      to: '/admin/announcements',
    },
  ];

  return (
    <div className="animate-fadeInUp">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-kalika-gold sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-kalika-cream/40">Welcome back to the KALIKA 2026 admin panel</p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.to}
            className="group flex items-center gap-4 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5 transition-all hover:border-kalika-gold/25"
          >
            <div className={`rounded-lg border p-3 ${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-kalika-cream">{stat.value}</p>
              <p className="text-xs text-kalika-cream/40">{stat.label}</p>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 text-kalika-cream/20 transition-transform group-hover:translate-x-0.5 group-hover:text-kalika-gold" />
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="mb-4 font-serif text-lg font-semibold text-kalika-cream">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/events"
            className="inline-flex items-center gap-2 rounded-lg border border-kalika-gold/20 bg-kalika-gold/5 px-4 py-2.5 text-sm font-medium text-kalika-gold transition-all hover:bg-kalika-gold/10"
          >
            <Plus className="h-4 w-4" />
            Add Event
          </Link>
          <Link
            to="/admin/results"
            className="inline-flex items-center gap-2 rounded-lg border border-kalika-gold/20 bg-kalika-gold/5 px-4 py-2.5 text-sm font-medium text-kalika-gold transition-all hover:bg-kalika-gold/10"
          >
            <Trophy className="h-4 w-4" />
            Publish Results
          </Link>
          <Link
            to="/admin/announcements"
            className="inline-flex items-center gap-2 rounded-lg border border-kalika-gold/20 bg-kalika-gold/5 px-4 py-2.5 text-sm font-medium text-kalika-gold transition-all hover:bg-kalika-gold/10"
          >
            <Megaphone className="h-4 w-4" />
            New Announcement
          </Link>
        </div>
      </div>

      {/* Recent Announcements */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-kalika-cream">Recent Announcements</h2>
          <Link to="/admin/announcements" className="text-xs text-kalika-gold/60 hover:text-kalika-gold">
            View all →
          </Link>
        </div>
        {announcements.length === 0 ? (
          <p className="text-sm text-kalika-cream/30">No announcements yet.</p>
        ) : (
          <div className="space-y-2">
            {announcements.map((ann) => (
              <div
                key={ann.id}
                className={`rounded-lg border p-4 ${
                  ann.priority === 'urgent'
                    ? 'border-red-500/20 bg-red-500/5'
                    : ann.priority === 'important'
                      ? 'border-kalika-gold/20 bg-kalika-gold/5'
                      : 'border-kalika-gold/10 bg-kalika-surface'
                }`}
              >
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-medium text-kalika-cream">{ann.title}</h3>
                  {ann.priority !== 'normal' && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        ann.priority === 'urgent' ? 'bg-red-500/10 text-red-400' : 'bg-kalika-gold/10 text-kalika-gold'
                      }`}
                    >
                      {ann.priority}
                    </span>
                  )}
                </div>
                <p className="mt-1 flex items-center gap-1 text-[11px] text-kalika-cream/25">
                  <Clock className="h-3 w-3" />
                  {new Date(ann.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
