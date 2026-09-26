import { useState, type FormEvent } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  Loader2,
  ToggleLeft,
  ToggleRight,
  CheckCircle,
  DownloadIcon,
  UndoIcon
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useEvents } from '../../hooks/useEvents';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import EmptyState from '../../components/ui/EmptyState';
import type { Event, EventFormData, EventType, EventStatus } from '../../types';
import { useNavigate } from 'react-router-dom';

const emptyForm: EventFormData = {
  name: '',
  type: 'individual',
  status: 'upcoming',
  date: '',
  start_time: '',
  end_time: '',
  venue: '',
  coordinator_name: '',
  coordinator_contact: '',
  guidelines_url: '',
  spot_registration_available: false,
  registrations_closed: false
};

export default function AdminEventsPage() {
  const navigate = useNavigate()
  const { data: events, loading, error, refetch } = useEvents(
    (q) => (q as any).order('date').order('start_time')
  );

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<EventFormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = events.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.venue.toLowerCase().includes(search.toLowerCase())
  );

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(event: Event) {
    setEditingId(event.id);
    setForm({
      name: event.name,
      type: event.type,
      status: event.status,
      date: event.date,
      start_time: event.start_time || '',
      end_time: event.end_time || '',
      venue: event.venue,
      coordinator_name: event.coordinator_name || '',
      coordinator_contact: event.coordinator_contact || '',
      guidelines_url: event.guidelines_url || '',
      spot_registration_available: event.spot_registration_available,
      registrations_closed: false,
    });
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const payload = {
      ...form,
    };

    let err;
    if (editingId) {
      ({ error: err } = await supabase.from('events').update(payload).eq('id', editingId));
    } else {
      ({ error: err } = await supabase.from('events').insert(payload));
    }

    setSubmitting(false);
    if (err) {
      setFormError(err.message);
    } else {
      setModalOpen(false);
      refetch();
    }
  }

  async function toggleSpotReg(event: Event) {
    await supabase.from('events').update({ spot_registration_available: !event.spot_registration_available }).eq('id', event.id);
    refetch();
  }

  async function markCompleted(event: Event) {
    await supabase.from('events').update({ status: 'results_pending' as EventStatus }).eq('id', event.id);
    refetch();
  }

  async function toggleRegistrationStatus(event: Event) {
    await supabase.from('events').update({ registrations_closed: !event.registrations_closed }).eq('id', event.id);
    refetch();
  }

  async function deleteEvent(event: Event) {
    if (!confirm(`Delete "${event.name}"? This cannot be undone.`)) return;
    await supabase.from('events').delete().eq('id', event.id);
    refetch();
  }

  async function unpublishEventResults(event: Event) {
    if (!confirm(`Unpublish "${event.name}" results? This cannot be undone.`)) return;
    await supabase.from('results').delete().eq('event_id', event.id);
    await supabase.from('events').update({ status: "results_pending" as EventStatus }).eq('id', event.id);
    refetch();
  }

  function updateForm<K extends keyof EventFormData>(key: K, value: EventFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  if (loading) return <LoadingSpinner message="Loading events..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <>
      <title>Events - Kalika admin</title>
      <div className="animate-fadeInUp">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-kalika-gold">Events</h1>
            <p className="text-sm text-kalika-cream/40">Manage all fest events</p>
          </div>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold px-4 py-2.5 text-sm font-semibold text-kalika-bg shadow-lg shadow-kalika-gold/20 transition-all hover:shadow-kalika-gold/40"
          >
            <Plus className="h-4 w-4" />
            Add Event
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-kalika-cream/30" />
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-kalika-gold/15 bg-kalika-surface py-2.5 pl-11 pr-4 text-sm text-kalika-cream placeholder-kalika-cream/30 outline-none transition-colors focus:border-kalika-gold/40"
          />
        </div>

        {/* Events list */}
        {filtered.length === 0 ? (
          <EmptyState title="No events found" message="Create your first event to get started." />
        ) : (
          <div className="space-y-2">
            {filtered.map((event) => (
              <div
                key={event.id}
                className="flex flex-col gap-3 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-4 sm:flex-row sm:items-center"
              >
                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-kalika-cream">{event.name}</h3>
                    <span className="rounded border border-kalika-gold/20 bg-kalika-gold/5 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-kalika-gold">
                      {event.type}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${event.status === 'ongoing'
                        ? 'bg-green-500/10 text-green-400'
                        : event.status === 'results_pending'
                          ? 'bg-amber-500/10 text-amber-400'
                          : event.status === 'results_published'
                            ? 'bg-kalika-cream/5 text-kalika-cream/40'
                            : 'bg-kalika-gold/10 text-kalika-gold'
                        }`}
                    >
                      {event.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-kalika-cream/30">
                    {event.date} · {event.start_time?.slice(0, 5)} – {event.end_time?.slice(0, 5)} · {event.venue}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  {(event.status === "ongoing" || event.status === "upcoming") && (
                    <button
                      onClick={async () => {
                        if (!confirm(`Are you sure you want to ${event.registrations_closed ? "close" : "open"} registrations for "${event.name}"?`)) return;
                        await toggleRegistrationStatus(event);
                      }}
                      title={event.registrations_closed ? 'Open registration' : 'Close registration'}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${event.registrations_closed
                        ? 'border-kalika-warmgold/30 bg-kalika-warmgold/10 text-kalika-warmgold'
                        : 'border-kalika-cream/10 bg-kalika-cream/5 text-kalika-cream/40 hover:text-kalika-cream'
                        }`}
                    >
                      {event.registrations_closed ? <ToggleRight className="h-3.5 w-3.5" /> : <ToggleLeft className="h-3.5 w-3.5" />}
                      Regs
                    </button>)
                  }

                  {/* Spot reg toggle */}
                  <button
                    onClick={async () => {
                      if (!confirm(`Are you sure you want to toggle spot registration for "${event.name}"?`)) return;
                      await toggleSpotReg(event)
                    }}
                    title={event.spot_registration_available ? 'Disable spot reg' : 'Enable spot reg'}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${event.spot_registration_available
                      ? 'border-kalika-warmgold/30 bg-kalika-warmgold/10 text-kalika-warmgold'
                      : 'border-kalika-cream/10 bg-kalika-cream/5 text-kalika-cream/40 hover:text-kalika-cream'
                      }`}
                  >
                    {event.spot_registration_available ? <ToggleRight className="h-3.5 w-3.5" /> : <ToggleLeft className="h-3.5 w-3.5" />}
                    Spot
                  </button>

                  {/* Mark completed -> results_pending */}
                  {event.status === 'upcoming' || event.status === 'ongoing' ? (
                    <button
                      onClick={async () => {
                        if (confirm(`Are you sure you want to mark "${event.name}" as completed?`)) {
                          await markCompleted(event)
                        }
                      }}
                      title="Mark as Results Pending"
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-500/20 bg-amber-500/5 px-2.5 py-1.5 text-[11px] font-medium text-amber-400/70 transition-colors hover:text-amber-400"
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                      Done
                    </button>
                  ) : null}

                  {/* {event.status !== "results_published" &&
                  <> */}
                  <button
                    onClick={() => openEdit(event)}
                    className="rounded-lg border border-kalika-gold/15 bg-kalika-gold/5 p-1.5 text-kalika-gold/60 transition-colors hover:text-kalika-gold"
                    title="Edit"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => deleteEvent(event)}
                    className="rounded-lg border border-red-500/15 bg-red-500/5 p-1.5 text-red-400/60 transition-colors hover:text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  {/* </>} */}

                  {event.status === "results_published" &&
                    <button
                      onClick={() => unpublishEventResults(event)}
                      className="rounded-lg border border-kalika-gold/15 bg-kalika-gold/5 p-1.5 text-kalika-gold/60 transition-colors hover:text-kalika-gold"
                      title="Unpublish event results"
                    >
                      <UndoIcon className="h-3.5 w-3.5" />
                    </button>
                  }

                  {event.status === "results_published"
                    && <button
                      onClick={() => navigate(`/admin/certificates/${event.id}`)}
                      className="inline-flex items-center gap-1 rounded-lg border border-green-500/20 bg-green-500/5 px-2.5 py-1.5 text-[11px] font-medium text-green-400/70 transition-colors hover:text-green-400"
                      title="Certificates">
                      <DownloadIcon className="h-3.5 w-3.5" /> Certificates
                    </button>
                  }
                </div>
              </div>
            ))}
          </div>
        )}

      </div>


      {/* ═══ Modal ═══ */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl border border-kalika-gold/15 bg-kalika-bg p-6 shadow-2xl animate-fadeInUp max-h-[90vh] overflow-y-auto">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-kalika-gold">
                {editingId ? 'Edit Event' : 'Create Event'}
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-kalika-cream/30 hover:text-kalika-cream">
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-2 text-sm text-red-400">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row: Name + Type */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="admin-label">Name *</label>
                  <input required value={form.name} onChange={(e) => updateForm('name', e.target.value)} className="admin-input" />
                </div>
                <div>
                  <label className="admin-label">Type *</label>
                  <select value={form.type} onChange={(e) => updateForm('type', e.target.value as EventType)} className="admin-input">
                    <option value="individual">Individual</option>
                    <option value="group">Group</option>
                  </select>
                </div>
              </div>

              {/* Row: Date, Start, End */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="admin-label">Date *</label>
                  <input required type="date" value={form.date} onChange={(e) => updateForm('date', e.target.value)} className="admin-input" />
                </div>
                <div>
                  <label className="admin-label">Start Time *</label>
                  <input required type="time" value={form.start_time} onChange={(e) => updateForm('start_time', e.target.value)} className="admin-input" />
                </div>
                <div>
                  <label className="admin-label">End Time *</label>
                  <input required type="time" value={form.end_time} onChange={(e) => updateForm('end_time', e.target.value)} className="admin-input" />
                </div>
              </div>

              {/* Row: Venue + Status */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="admin-label">Venue *</label>
                  <input required value={form.venue} onChange={(e) => updateForm('venue', e.target.value)} className="admin-input" />
                </div>
                <div>
                  <label className="admin-label">Status</label>
                  <select value={form.status} onChange={(e) => updateForm('status', e.target.value as EventStatus)} className="admin-input">
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="results_pending">Results Pending</option>
                    <option value="results_published">Results Published</option>
                  </select>
                </div>
              </div>

              {/* Row: Coordinator */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="admin-label">Coordinator Name</label>
                  <input value={form.coordinator_name} onChange={(e) => updateForm('coordinator_name', e.target.value)} className="admin-input" />
                </div>
                <div>
                  <label className="admin-label">Coordinator Phone</label>
                  <input value={form.coordinator_contact} onChange={(e) => updateForm('coordinator_contact', e.target.value)} className="admin-input" />
                </div>
              </div>

              {/* Guidelines URL */}
              <div>
                <label className="admin-label">Guidelines URL</label>
                <input value={form.guidelines_url} onChange={(e) => updateForm('guidelines_url', e.target.value)} className="admin-input" />
              </div>

              {/* Row: Spot Reg */}
              <div className="flex items-end">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={form.spot_registration_available}
                    onChange={(e) => updateForm('spot_registration_available', e.target.checked)}
                    className="h-4 w-4 rounded border-kalika-gold/30 bg-kalika-bg text-kalika-gold accent-kalika-gold"
                  />
                  <span className="text-sm text-kalika-cream/60">Allow Spot Registration</span>
                </label>
              </div>

              {/* Submit */}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-kalika-gold/15 px-4 py-2 text-sm text-kalika-cream/50 hover:text-kalika-cream">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold px-5 py-2 text-sm font-semibold text-kalika-bg disabled:opacity-50"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingId ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
