import { AlertCircle, CheckCircle2, Loader2, Plus, Trash2, Trophy } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import ErrorState from '../../components/ui/ErrorState';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useEvents } from '../../hooks/useEvents';
import { useSupabaseQuery } from '../../hooks/useSupabase';
import { supabase } from '../../lib/supabase';
import type { Department, Result, ResultFormRow } from '../../types';

const POSITION_LABELS: Record<number, string> = {
  1: '🥇 1st Place',
  2: '🥈 2nd Place',
  3: '🥉 3rd Place',
};

function makeEmptyRow(position: number): ResultFormRow {
  return { position, student_name: '', year: '', department_id: null };
}

export default function AdminResultsPage() {
  const { data: events, loading: evLoading, error: evError, refetch: refetchEvents } =
    useEvents();
  const { data: departments, loading: depLoading } =
    useSupabaseQuery<Department>('departments', '*', (q) => (q as any).order('name'));
  const { data: existingResults, refetch: refetchResults } =
    useSupabaseQuery<Result>('results');

  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [rows, setRows] = useState<ResultFormRow[]>([makeEmptyRow(1)]);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const pendingEvents = useMemo(
    () => events.filter((e) => e.status === 'results_pending'),
    [events]
  );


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

  function addRow() {
    setRows((prev) => {
      // Default the new row to the next unused position (1 -> 2 -> 3),
      // falling back to 1 once all three have been used at least once.
      const used = new Set(prev.map((r) => r.position));
      const nextPosition = [1, 2, 3].find((p) => !used.has(p)) ?? 1;
      return [...prev, makeEmptyRow(nextPosition)];
    });
  }

  function removeRow(index: number) {
    setRows((prev) => {
      if (prev.length <= 1) return prev; // keep at least one row
      return prev.filter((_, i) => i !== index);
    });
  }

  function handleSelectEvent(eventId: string | null) {
    setSelectedEventId(eventId);
    setRows([makeEmptyRow(1)]);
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

    if (rows.length === 0) {
      setFormError('Please add at least one result.');
      return;
    }

    // Validate
    for (const row of rows) {
      if (!row.position) {
        setFormError('Please select a position for every row.');
        return;
      }
      if (row.department_id === null) {
        setFormError(`Please select a department for the ${POSITION_LABELS[row.position]} row.`);
        return;
      }
      if (!isGroup && !row.student_name.trim()) {
        setFormError(`Please enter a student name for the ${POSITION_LABELS[row.position]} row.`);
        return;
      }
      if (!isGroup && !row.year.trim()) {
        setFormError(`Please enter a year for the ${POSITION_LABELS[row.position]} row.`);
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
      await supabase.from('events').update({ status: 'results_published' }).eq('id', selectedEventId);

      setSuccess(true);
      setRows([makeEmptyRow(1)]);
      setSelectedEventId(null);
      refetchEvents();
      refetchResults();
      setSubmitting(false);
    }
  }

  if (evLoading || depLoading) return <LoadingSpinner message="Loading..." />;
  if (evError) return <ErrorState message={evError} onRetry={refetchEvents} />;

  // Sort rows for display purposes only (1st, 2nd, 3rd), without reordering
  // the underlying state indices used for update/remove.
  const displayOrder = rows
    .map((row, index) => ({ row, index }))
    .sort((a, b) => a.row.position - b.row.position);

  return (
    <div className="animate-fadeInUp">
      <title>Results - Kalika admin</title>
      <div className="mb-8">
        <h1 className="flex items-center gap-3 font-serif text-2xl font-bold text-kalika-gold">
          <Trophy className="h-7 w-7" />
          Publish Results
        </h1>
        <p className="mt-1 text-sm text-kalika-cream/40">
          Select a pending event, then add a row per winner. Skip positions that don't apply, or add multiple rows for ties.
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
            <div className="space-y-3">
              {displayOrder.map(({ row, index }, displayIdx) => (
                <div key={index} className="rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5">
                  <div className="grid gap-4 sm:grid-cols-[0.9fr_1fr_1fr_1fr_auto] sm:items-end">
                    {/* Position */}
                    <div>
                      <label className="admin-label">Position *</label>
                      <select
                        value={row.position}
                        onChange={(e) => updateRow(index, 'position', parseInt(e.target.value, 10))}
                        className="admin-input"
                      >
                        <option value={1}>🥇 1st Place</option>
                        <option value={2}>🥈 2nd Place</option>
                        <option value={3}>🥉 3rd Place</option>
                      </select>
                    </div>

                    {/* Department */}
                    <div>
                      <label className="admin-label">Department *</label>
                      <select
                        value={row.department_id ?? ''}
                        onChange={(e) => updateRow(index, 'department_id', e.target.value || null)}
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
                        onChange={(e) => updateRow(index, 'student_name', e.target.value)}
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
                        onChange={(e) => updateRow(index, 'year', e.target.value)}
                        disabled={isGroup}
                        placeholder={isGroup ? 'N/A for Group' : 'e.g. 1st'}
                        className="admin-input disabled:opacity-40"
                      />
                    </div>

                    {/* Remove */}
                    <div>
                      {rows.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeRow(index)}
                          aria-label="Remove row"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/20 text-red-400 transition-colors hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  {displayIdx === 0 && rows.filter((r) => r.position === row.position).length > 1 && (
                    <p className="mt-2 text-xs text-kalika-cream/40">Tied with another entry at this position</p>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addRow}
              className="inline-flex items-center gap-2 rounded-lg border border-kalika-gold/20 px-4 py-2 text-sm font-medium text-kalika-gold transition-colors hover:bg-kalika-gold/10"
            >
              <Plus className="h-4 w-4" />
              Add Row
            </button>

            {formError && (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {formError}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={submitting || alreadyHasResults}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold px-6 py-3 text-sm font-semibold text-kalika-bg shadow-lg shadow-kalika-gold/20 transition-all hover:shadow-kalika-gold/40 disabled:opacity-50"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Publish Results
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}