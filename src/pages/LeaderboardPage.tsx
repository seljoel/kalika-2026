import { useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp, Crown, Trophy } from 'lucide-react';
import { useSupabaseQuery } from '../hooks/useSupabase';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { LeaderboardSummary } from '../types';

const rankStyle: Record<number, { badge: string; ring: string }> = {
  1: { badge: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30', ring: 'ring-yellow-500/20' },
  2: { badge: 'bg-gray-300/10 text-gray-300 border-gray-400/20', ring: 'ring-gray-400/10' },
  3: { badge: 'bg-amber-700/15 text-amber-600 border-amber-700/25', ring: 'ring-amber-700/10' },
};

export default function LeaderboardPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  // View already orders by total_points DESC
  const { data: leaderboard, loading, error, refetch } = useSupabaseQuery<LeaderboardSummary>(
    'leaderboard_summary',
    'department_id, department_name, short_name, total_points, individual_points, group_points'
  );

  const maxPoints = leaderboard.length > 0 ? leaderboard[0]?.total_points || 1 : 1;

  function toggleExpand(deptId: string) {
    setExpanded(expanded === deptId ? null : deptId);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Header */}
      <title>Leaderboard - Kalika 2026, TKMCE</title>

      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Kalathilakam */}
        <div
          className="animate-fadeInUp relative overflow-hidden rounded-2xl border border-kalika-gold/20 bg-gradient-to-br from-kalika-surface via-kalika-surface to-kalika-maroon/50 p-6 text-center shadow-lg shadow-black/20"
        >
          <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-kalika-gold/10 blur-2xl" />
          <Crown className="mx-auto mb-2 h-7 w-7 text-kalika-gold drop-shadow-[0_0_6px_rgba(212,175,55,0.35)]" />
          <h1 className="mt-1 text-2xl font-bold text-kalika-gold sm:text-3xl">കലാതിലകം</h1>
          <div className="mx-auto my-3 h-px w-12 bg-kalika-gold/30" />
          <p className="font-serif text-2xl font-semibold text-kalika-cream">Akshadha A</p>
          <p className="mt-0.5 text-sm text-kalika-cream/40">Civil Engineering &middot; 1st year</p>
        </div>

        {/* Kalaprathibha */}
        <div
          className="animate-fadeInUp relative overflow-hidden rounded-2xl border border-kalika-gold/20 bg-gradient-to-br from-kalika-surface via-kalika-surface to-kalika-maroon/50 p-6 text-center shadow-lg shadow-black/20"
          style={{ animationDelay: '0.05s' }}
        >
          <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-kalika-gold/10 blur-2xl" />
          <Crown className="mx-auto mb-2 h-7 w-7 text-kalika-gold drop-shadow-[0_0_6px_rgba(212,175,55,0.35)]" />
          <h1 className="mt-1 text-2xl font-bold text-kalika-gold sm:text-3xl">കലാപ്രതിഭ</h1>
          <div className="mx-auto my-3 h-px w-12 bg-kalika-gold/30" />
          <p className="font-serif text-2xl font-semibold text-kalika-cream">Jithul K</p>
          <p className="mt-0.5 text-sm text-kalika-cream/40">Computer Science &amp; Engineering &middot; 1st year</p>
        </div>
      </div>
      {/* 
      <div className="mb-8 animate-fadeInUp">
        <h1>കലാതിലകം</h1>
        <div>Akshadha AK</div>
        <div>Civil Engineering (1st year)</div>
      </div> */}

      {/* <div className="mb-8 animate-fadeInUp">
        <h1>കലാപ്രതിഭ</h1>
        <div>Jithul K</div>
        <div>Computer Science & Engineering (1st year)</div>
      </div> */}

      <div className="mb-8 animate-fadeInUp">
        <h1 className="flex items-center gap-3 font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">
          <BarChart3 className="h-8 w-8" />
          Leaderboard
        </h1>
        <p className="mt-1 text-sm text-kalika-cream/40">Overall department standings based on event results</p>
      </div>

      {loading ? (
        <LoadingSpinner message="Loading leaderboard..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : leaderboard.length === 0 ? (
        <EmptyState
          title="No results yet"
          message="The leaderboard will populate once event results are published."
          icon={<Trophy className="h-10 w-10 text-kalika-gold/40" />}
        />
      ) : (
        <>
          {/* Top 3 Podium */}
          {leaderboard.length >= 3 && (
            <div className="mb-10 grid grid-cols-3 gap-2 sm:gap-3 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              {/* 2nd place */}
              <div className="mt-6 sm:mt-8 flex flex-col items-center rounded-xl border border-gray-400/15 bg-kalika-surface p-3 sm:p-4 text-center">
                <span className="mb-1 text-xl sm:mb-2 sm:text-2xl">🥈</span>
                <p className="text-[11px] font-semibold text-kalika-cream sm:text-xs">{leaderboard[1].department_name}</p>
                <p className="mt-0.5 font-serif text-lg font-bold text-gray-300 sm:mt-1 sm:text-xl">{leaderboard[1].total_points}</p>
                <p className="text-[9px] text-kalika-cream/30 sm:text-[10px]">points</p>
              </div>

              {/* 1st place */}
              <div className="flex flex-col items-center rounded-xl border border-yellow-500/25 bg-yellow-500/5 p-3 sm:p-4 text-center ring-2 ring-yellow-500/10">
                <span className="mb-1 text-2xl sm:mb-2 sm:text-3xl">🥇</span>
                <p className="text-xs font-bold text-kalika-cream sm:text-sm">{leaderboard[0].department_name}</p>
                <p className="mt-0.5 font-serif text-xl font-bold text-yellow-400 sm:mt-1 sm:text-2xl">{leaderboard[0].total_points}</p>
                <p className="text-[9px] text-kalika-cream/30 sm:text-[10px]">points</p>
              </div>

              {/* 3rd place */}
              <div className="mt-6 sm:mt-8 flex flex-col items-center rounded-xl border border-amber-700/20 bg-kalika-surface p-3 sm:p-4 text-center">
                <span className="mb-1 text-xl sm:mb-2 sm:text-2xl">🥉</span>
                <p className="text-[11px] font-semibold text-kalika-cream sm:text-xs">{leaderboard[2].department_name}</p>
                <p className="mt-0.5 font-serif text-lg font-bold text-amber-600 sm:mt-1 sm:text-xl">{leaderboard[2].total_points}</p>
                <p className="text-[9px] text-kalika-cream/30 sm:text-[10px]">points</p>
              </div>
            </div>
          )}

          {/* Full ranking list */}
          <div className="stagger space-y-2">
            {leaderboard.map((dept, index) => {
              const rank = index + 1;  // View already sorted by total_points DESC
              const style = rankStyle[rank];
              const isExpanded = expanded === dept.department_id;
              const barWidth = `${Math.max((dept.total_points / maxPoints) * 100, 2)}%`;

              return (
                <div key={dept.department_id}>
                  <button
                    onClick={() => toggleExpand(dept.department_id)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all hover:border-kalika-gold/25 ${style ? `${style.ring} ring-1` : ''
                      } ${isExpanded ? 'border-kalika-gold/30 bg-kalika-gold/5' : 'border-kalika-gold/10 bg-kalika-surface'}`}
                  >
                    {/* Rank */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-serif text-lg font-bold ${style ? style.badge : 'border-kalika-cream/10 bg-kalika-cream/5 text-kalika-cream/40'
                        }`}
                    >
                      {rank}
                    </div>

                    {/* Name + bar */}
                    <div className="min-w-0 flex-1">
                      <p className="mb-1.5 text-sm font-semibold text-kalika-cream">{dept.department_name}</p>
                      <div className="h-1.5 w-full rounded-full bg-kalika-maroon">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-kalika-gold to-kalika-warmgold transition-all duration-700"
                          style={{ width: barWidth }}
                        />
                      </div>
                    </div>

                    {/* Points + expand */}
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-lg font-bold text-kalika-gold">{dept.total_points}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-kalika-cream/30" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-kalika-cream/30" />
                      )}
                    </div>
                  </button>

                  {/* Expanded breakdown — only Individual & Group (no stage in DB) */}
                  {isExpanded && (
                    <div className="animate-fadeIn mt-1 ml-0 sm:ml-14 grid grid-cols-2 gap-2 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-3 sm:p-4">
                      {[
                        { label: 'Individual', value: dept.individual_points, color: 'text-blue-400' },
                        { label: 'Group', value: dept.group_points, color: 'text-emerald-400' },
                      ].map((cat) => (
                        <div key={cat.label} className="text-center">
                          <p className="text-[9px] font-medium uppercase tracking-widest text-kalika-cream/30 sm:text-[10px]">
                            {cat.label}
                          </p>
                          <p className={`font-serif text-base font-bold sm:text-lg ${cat.color}`}>{cat.value}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
