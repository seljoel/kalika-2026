// ──────────────────────────────────────────────
// KALIKA 2026 — Supabase Table Types
// ──────────────────────────────────────────────

export type EventType = 'individual' | 'group' | 'stage';
export type EventStatus = 'upcoming' | 'ongoing' | 'completed';
export type AnnouncementPriority = 'normal' | 'important' | 'urgent';

export interface Department {
  id: number;
  name: string;
  short_name: string;
  color: string;
}

export interface Event {
  id: number;
  name: string;
  description: string;
  type: EventType;
  status: EventStatus;
  date: string;            // separate date column (YYYY-MM-DD)
  start_time: string;
  end_time: string;
  venue: string;
  coordinator_name: string;
  coordinator_phone: string;
  rules: string | null;
  max_participants: number | null;
  spot_registration: boolean;
  department_id: number | null;
}

export interface Result {
  id: number;
  event_id: number;
  position: number;        // 1, 2, 3
  participant_name: string;
  department_id: number | null;
  points: number;
}

export interface Announcement {
  id: number;
  title: string;
  content: string;
  priority: AnnouncementPriority;
  created_at: string;
  is_pinned: boolean;
}

export interface LeaderboardSummary {
  department_id: number;
  department_name: string;
  total_points: number;
  individual_points: number;
  group_points: number;
  stage_points: number;
  rank: number;
}

// ──────────────────────────────────────────────
// Auth / Admin types
// ──────────────────────────────────────────────

export type UserRole = 'admin' | 'super_admin';

export interface Profile {
  id: string;           // UUID, FK to auth.users.id
  email: string;
  role: UserRole;
  created_at: string;
}

// ──────────────────────────────────────────────
// Joined / enriched types used in the UI
// ──────────────────────────────────────────────

export interface EventWithResults extends Event {
  results: Result[];
}

export interface ResultWithEvent extends Result {
  events: Pick<Event, 'id' | 'name' | 'type'>;
}

// ──────────────────────────────────────────────
// Form input types for Admin CRUD
// ──────────────────────────────────────────────

export interface EventFormData {
  name: string;
  description: string;
  type: EventType;
  status: EventStatus;
  date: string;
  start_time: string;
  end_time: string;
  venue: string;
  coordinator_name: string;
  coordinator_phone: string;
  rules: string;
  max_participants: number | null;
  spot_registration: boolean;
  department_id: number | null;
}

export interface ResultFormRow {
  position: number;
  participant_name: string;
  department_id: number | null;
  points: number;
}

export interface AnnouncementFormData {
  title: string;
  content: string;
  priority: AnnouncementPriority;
  is_pinned: boolean;
}
