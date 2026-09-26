// ──────────────────────────────────────────────
// KALIKA 2026 — Supabase Table Types
// Aligned with DB_SCHEMA_REFERENCE.sql
// ──────────────────────────────────────────────

export type EventType = 'individual' | 'group';
export type EventStatus = 'upcoming' | 'ongoing' | 'results_pending' | 'results_published';
export type AnnouncementPriority = 'normal' | 'important' | 'urgent';

export interface Department {
  id: string;             // UUID
  name: string;
  short_name: string;
  created_at: string;
}

export interface Event {
  id: string;             // UUID
  name: string;
  type: EventType;
  date: string;           // DATE (YYYY-MM-DD)
  start_time: string;     // TIME
  end_time: string;       // TIME
  venue: string;
  coordinator_name: string | null;
  coordinator_contact: string | null;
  guidelines_url: string | null;
  spot_registration_available: boolean;
  status: EventStatus;
  created_at: string;
  updated_at: string;
  registrations_closed: boolean;
}

export interface Result {
  id: string;             // UUID
  event_id: string;       // UUID FK → events
  position: number;       // 1, 2, or 3
  student_name: string | null;   // nullable for group events
  year: string | null;           // nullable for group events
  department_id: string;  // UUID FK → departments (NOT NULL)
  created_at: string;
  updated_at: string;
}

export interface Announcement {
  id: string;             // UUID
  title: string;
  content: string;
  priority: AnnouncementPriority;
  is_pinned: boolean;
  is_published: boolean;
  published_at: string;
  created_at: string;
}

export interface LeaderboardSummary {
  department_id: string;  // UUID
  department_name: string;
  short_name: string;
  total_points: number;
  individual_points: number;
  group_points: number;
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
  results: (Result & { departments: Department })[];
}

export interface ResultWithEvent extends Result {
  events: Pick<Event, 'id' | 'name' | 'type'>;
}

export interface ResultWithDepartment extends Result {
  departments: Pick<Department, 'id' | 'name' | 'short_name'> | null;
}

export interface ResultWithEventAndDepartment extends Result {
  events: Pick<Event, 'id' | 'name' | 'type'>;
  departments: Pick<Department, 'id' | 'name' | 'short_name'> | null;
}

// ──────────────────────────────────────────────
// Form input types for Admin CRUD
// ──────────────────────────────────────────────

export interface EventFormData {
  name: string;
  type: EventType;
  status: EventStatus;
  date: string;
  start_time: string;
  end_time: string;
  venue: string;
  coordinator_name: string;
  coordinator_contact: string;
  guidelines_url: string;
  spot_registration_available: boolean;
  registrations_closed: boolean;
}

export interface ResultFormRow {
  position: number;
  student_name: string;
  year: string;
  department_id: string | null;
}

export interface AnnouncementFormData {
  title: string;
  content: string;
  priority: AnnouncementPriority;
  is_pinned: boolean;
  is_published: boolean;
}
