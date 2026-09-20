import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

interface UseSupabaseResult<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Generic hook for fetching data from a Supabase table/view.
 *
 * @param table   - The table or view name
 * @param select  - The select expression (defaults to '*')
 * @param filters - A callback that receives the query builder to apply filters
 * @param deps    - Extra dependency array to trigger refetches
 */
export function useSupabaseQuery<T>(
  table: string,
  select: string = '*',
  filters?: (query: ReturnType<typeof supabase.from>) => ReturnType<typeof supabase.from>,
  deps: unknown[] = []
): UseSupabaseResult<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);

  const refetch = useCallback(() => setTrigger((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    async function fetchData() {
      try {
        let query = supabase.from(table).select(select) as any; // eslint-disable-line @typescript-eslint/no-explicit-any
        if (filters) {
          query = filters(query);
        }

        const { data: result, error: err } = await query;
        if (cancelled) return;

        if (err) {
          setError(err.message);
          setData([]);
        } else {
          setData((result as T[]) ?? []);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'An unexpected error occurred');
          setData([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, select, trigger, ...deps]);

  return { data, loading, error, refetch };
}

/**
 * Fetch a single row by id.
 */
export function useSupabaseSingle<T>(
  table: string,
  id: string | number | undefined,
  select: string = '*'
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id === undefined) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    async function fetchData() {
      try {
        const { data: result, error: err } = await supabase
          .from(table)
          .select(select)
          .eq('id', id!)
          .single();

        if (cancelled) return;

        if (err) {
          setError(err.message);
          setData(null);
        } else {
          setData(result as T);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'An unexpected error occurred');
          setData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, [table, id, select]);

  return { data, loading, error };
}
