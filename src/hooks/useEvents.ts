import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { applyDerivedStatuses } from '../utils/eventStatus';
import type { Event } from '../types';

interface UseEventsResult {
  data: Event[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Fetches all events from Supabase and overlays derived time-based statuses.
 * The `status` column in the returned events reflects the CURRENT time, not
 * whatever is stored in the database — except for 'results_published' which
 * is always honoured as-is.
 *
 * Also sets up a 30-second interval to re-compute derived statuses so the UI
 * updates in real-time without a page refresh.
 */
export function useEvents(
  filters?: (query: ReturnType<typeof supabase.from>) => ReturnType<typeof supabase.from>
): UseEventsResult {
  const [rawEvents, setRawEvents] = useState<Event[]>([]);
  const [data, setData] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);

  const refetch = useCallback(() => setTrigger((t) => t + 1), []);

  // Fetch from Supabase
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    async function fetchData() {
      try {
        let query = supabase.from('events').select('*') as any; // eslint-disable-line @typescript-eslint/no-explicit-any
        if (filters) {
          query = filters(query);
        }

        const { data: result, error: err } = await query;
        if (cancelled) return;

        if (err) {
          setError(err.message);
          setRawEvents([]);
        } else {
          const events = (result as Event[]) ?? [];
          setRawEvents(events);
          setData(applyDerivedStatuses(events));
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'An unexpected error occurred');
          setRawEvents([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  // Re-compute derived statuses every 30 seconds — no extra network calls.
  useEffect(() => {
    if (rawEvents.length === 0) return;

    const interval = setInterval(() => {
      setData(applyDerivedStatuses(rawEvents));
    }, 30_000);

    return () => clearInterval(interval);
  }, [rawEvents]);

  return { data, loading, error, refetch };
}
