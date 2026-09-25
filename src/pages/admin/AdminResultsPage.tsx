import { AlertCircle, CheckCircle2, Loader2, Trophy } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import ErrorState from '../../components/ui/ErrorState';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useEvents } from '../../hooks/useEvents';
import { useSupabaseQuery } from '../../hooks/useSupabase';
import { supabase } from '../../lib/supabase';
import type { Department, Result, ResultFormRow } from '../../types';

function emptyRows(): ResultFormRow[] {
  return [
    { position: 1, student_name: '', year: '', department_id: null },
    { position: 2, student_name: '', year: '', department_id: null },
    { position: 3, student_name: '', year: '', department_id: null },
  ];
}

export default function AdminResultsPage() {
  const { data: events, loading: evLoading, error: evError, refetch: refetchEvents } =
    useEvents();
  const { data: departments, loading: depLoading } =
    useSupabaseQuery<Department>('departments', '*', (q) => (q as any).order('name'));
  const { data: existingResults, refetch: refetchResults } =
    useSupabaseQuery<Result>('results');

  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [rows, setRows] = useState<ResultFormRow[]>(emptyRows());
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Events that are results_pending
  const pendingEvents = useMemo(
    () => events.filter((e) => e.status === 'results_pending'),
    [events]
  );

  // Events that already have results
  const eventsWithResults = useMemo(() => {
    const ids = new Set(existingResults.map((r) => r.event_id));
    return ids;
  }, [existingResults]);

  const selectedEvent = events.find((e) => e.id === selectedEventId) || null;
  const isGroup = selectedEvent?.type === 'group';
  const alreadyHasResults = selectedEventId ? eventsWithResults.has(selectedEventId) : false;

  function updateRow(index: number, field: keyof ResultFormRow, value: string | number | null) {
    setRows((prev) =>
      prev.map((r, i) => (i === index ? { ...r, [field]: value } : r))
    );
  }

  function handleSelectEvent(eventId: string | null) {
    setSelectedEventId(eventId);
    setRows(emptyRows());
    setFormError(null);
    setSuccess(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setSuccess(false);

    if (!selectedEventId) {
      setFormError('Please select an event.');
      return;
    }

    // Validate
    for (const row of rows) {
      if (row.department_id === null) {
        setFormError(`Please select a department for position #${row.position}.`);
        return;
      }
      if (!isGroup && !row.student_name.trim()) {
        setFormError(`Please enter a student name for position #${row.position}.`);
        return;
      }
      if (!isGroup && !row.year.trim()) {
        setFormError(`Please enter a year for position #${row.position}.`);
        return;
      }
    }

    setSubmitting(true);

    const payload = rows.map((r) => ({
      event_id: selectedEventId,
      position: parseInt(String(r.position), 10),
      student_name: isGroup ? null : r.student_name.trim(),
      year: isGroup ? null : r.year.trim(),
      department_id: r.department_id,
    }));

    const { error: err } = await supabase.from('results').insert(payload);

    if (err) {
      setFormError(err.message);
      setSubmitting(false);
    } else {
      // Update event status to results_published
      await supabase.from('events').update({ status: 'results_published' }).eq('id', selectedEventId);

      setSuccess(true);
      setRows(emptyRows());
      setSelectedEventId(null);
      refetchEvents();
      refetchResults();
      setSubmitting(false);
    }
  }

  if (evLoading || depLoading) return <LoadingSpinner message="Loading..." />;
  if (evError) return <ErrorState message={evError} onRetry={refetchEvents} />;

  return (
    <div className="animate-fadeInUp">
      <title>Results - Kalika admin</title>
      <div className="mb-8">
        <h1 className="flex items-center gap-3 font-serif text-2xl font-bold text-kalika-gold">
          <Trophy className="h-7 w-7" />
          Publish Results
        </h1>
        <p className="mt-1 text-sm text-kalika-cream/40">
          Select a pending event and enter the 1st, 2nd, and 3rd place results
        </p>
      </div>

      {success && (
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3 text-sm text-green-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Results published successfully! The leaderboard will update automatically.
        </div>
      )}

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        {/* Event selector */}
        <div>
          <label className="admin-label">Select Event *</label>
          <select
            value={selectedEventId ?? ''}
            onChange={(e) => handleSelectEvent(e.target.value || null)}
            className="admin-input"
          >
            <option value="">Choose a pending event...</option>
            {pendingEvents.map((ev) => (
              <option key={ev.id} value={ev.id} disabled={eventsWithResults.has(ev.id)}>
                {ev.name} ({ev.type}){eventsWithResults.has(ev.id) ? ' — Results already published' : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Warning if already has results */}
        {alreadyHasResults && (
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm text-amber-400">
            This event already has published results. Select a different event.
          </div>
        )}

        {/* Event type indicator */}
        {selectedEvent && !alreadyHasResults && (
          <>
            <div className="rounded-lg border border-kalika-gold/15 bg-kalika-gold/5 px-4 py-3">
              <p className="text-sm text-kalika-gold">
                Event type: <span className="font-semibold capitalize">{selectedEvent.type}</span>
                {isGroup && (
                  <span className="ml-2 text-kalika-cream/40">
                    — Student name and year are not required for group events
                  </span>
                )}
              </p>
            </div>

            {/* Result rows */}
            <div className="space-y-4">
              {rows.map((row, i) => {
                const medals = ['🥇 1st Place', '🥈 2nd Place', '🥉 3rd Place'];
                return (
                  <div key={row.position} className="rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5">
                    <h3 className="mb-4 text-sm font-semibold text-kalika-cream">{medals[i]}</h3>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {/* Department */}
                      <div>
                        <label className="admin-label">Department *</label>
                        <select
                          value={row.department_id ?? ''}
                          onChange={(e) => updateRow(i, 'department_id', e.target.value || null)}
                          className="admin-input"
                        >
                          <option value="">Select dept...</option>
                          {departments.map((d) => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                          ))}
                        </select>
                      </div>

                      {/* Student name — disabled for group */}
                      <div>
                        <label className="admin-label">Student Name {!isGroup && '*'}</label>
                        <input
                          value={row.student_name}
                          onChange={(e) => updateRow(i, 'student_name', e.target.value)}
                          disabled={isGroup}
                          placeholder={isGroup ? 'N/A for Group' : 'Enter name'}
                          className="admin-input disabled:opacity-40"
                        />
                      </div>

                      {/* Year — disabled for group */}
                      <div>
                        <label className="admin-label">Year {!isGroup && '*'}</label>
                        <input
                          value={row.year}
                          onChange={(e) => updateRow(i, 'year', e.target.value)}
                          disabled={isGroup}
                          placeholder={isGroup ? 'N/A for Group' : 'e.g. 1st'}
                          className="admin-input disabled:opacity-40"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {formError && (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || alreadyHasResults}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold px-6 py-3 text-sm font-semibold text-kalika-bg shadow-lg shadow-kalika-gold/20 transition-all hover:shadow-kalika-gold/40 disabled:opacity-50"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Publish Results
            </button>
          </>
        )}
      </form>
    </div>
  );
}
