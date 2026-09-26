import type { Event, EventStatus } from '../types';

/**
 * Derives the effective event status from current time vs. the event's
 * date/start_time/end_time fields.
 *
 * Rules:
 *  - 'results_published' is a permanent end-state — always honour it.
 *  - Otherwise, derive from the clock:
 *      now < start  →  'upcoming'
 *      now >= start && now < end  →  'ongoing'
 *      now >= end   →  'results_pending'
 */
export function getEffectiveEventStatus(event: Event): EventStatus {
  // Permanent end-state — never override.
  if (event.status === 'results_published') return 'results_published';
  if (event.status === "results_pending") return "results_pending";

  // Build full ISO timestamps from the date + time columns.
  // event.date is "YYYY-MM-DD", event.start_time / end_time is "HH:MM:SS".
  const start = new Date(`${event.date}T${event.start_time}`);
  const end = new Date(`${event.date}T${event.end_time}`);

  // Guard against invalid dates (missing fields).
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return event.status;
  }

  const now = new Date();

  if (now < start) return 'upcoming';
  if (now >= start && now < end) return 'ongoing';
  return 'results_pending';
}

/**
 * Applies getEffectiveEventStatus to every event in an array.
 * This is a pure function — it returns a NEW array and never mutates Supabase data.
 */
export function applyDerivedStatuses(events: Event[]): Event[] {
  return events.map((event) => ({
    ...event,
    status: getEffectiveEventStatus(event),
  }));
}
