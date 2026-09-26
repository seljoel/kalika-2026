import {
  Loader2,
  Megaphone,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import Markd from '../../components/ui/markd';
import { useSupabaseQuery } from '../../hooks/useSupabase';
import { supabase } from '../../lib/supabase';
import type { Announcement, AnnouncementFormData, AnnouncementPriority } from '../../types';

const emptyForm: AnnouncementFormData = {
  title: '',
  content: '',
  priority: 'normal',
  is_pinned: false,
  is_published: true,
};

export default function AdminAnnouncementsPage() {
  const { data: announcements, loading, error, refetch } = useSupabaseQuery<Announcement>(
    'announcements',
    '*',
    (q) => (q as any).order('is_pinned', { ascending: false }).order('created_at', { ascending: false })
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AnnouncementFormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(ann: Announcement) {
    setEditingId(ann.id);
    setForm({
      title: ann.title,
      content: ann.content,
      priority: ann.priority,
      is_pinned: ann.is_pinned,
      is_published: ann.is_published,
    });
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    let err;
    if (editingId) {
      ({ error: err } = await supabase.from('announcements').update(form).eq('id', editingId));
    } else {
      ({ error: err } = await supabase.from('announcements').insert(form));
    }

    setSubmitting(false);
    if (err) {
      setFormError(err.message);
    } else {
      setModalOpen(false);
      refetch();
    }
  }

  async function deleteAnnouncement(ann: Announcement) {
    if (!confirm(`Delete "${ann.title}"?`)) return;
    await supabase.from('announcements').delete().eq('id', ann.id);
    refetch();
  }

  async function togglePin(ann: Announcement) {
    await supabase.from('announcements').update({ is_pinned: !ann.is_pinned }).eq('id', ann.id);
    refetch();
  }

  function updateForm<K extends keyof AnnouncementFormData>(key: K, value: AnnouncementFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  if (loading) return <LoadingSpinner message="Loading announcements..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <>
      <div className="animate-fadeInUp">
        {/* Header */}
        <title>Announcements - Kalika admin</title>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-3 font-serif text-2xl font-bold text-kalika-gold">
              <Megaphone className="h-7 w-7" />
              Announcements
            </h1>
            <p className="text-sm text-kalika-cream/40">Create, edit, and manage announcements</p>
          </div>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold px-4 py-2.5 text-sm font-semibold text-kalika-bg shadow-lg shadow-kalika-gold/20 transition-all hover:shadow-kalika-gold/40"
          >
            <Plus className="h-4 w-4" />
            New Announcement
          </button>
        </div>

        {/* List */}
        {announcements.length === 0 ? (
          <EmptyState title="No announcements" message="Create your first announcement." />
        ) : (
          <div className="space-y-2">
            {announcements.map((ann) => (
              <div
                key={ann.id}
                className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${ann.priority === 'urgent'
                  ? 'border-red-500/20 bg-red-500/5'
                  : ann.priority === 'important'
                    ? 'border-kalika-gold/20 bg-kalika-gold/5'
                    : 'border-kalika-gold/10 bg-kalika-surface'
                  }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    {ann.is_pinned && <Star className="h-3.5 w-3.5 shrink-0 fill-kalika-gold text-kalika-gold" />}
                    <h3 className="font-medium text-kalika-cream">{ann.title}</h3>
                    {ann.priority !== 'normal' && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${ann.priority === 'urgent' ? 'bg-red-500/10 text-red-400' : 'bg-kalika-gold/10 text-kalika-gold'
                          }`}
                      >
                        {ann.priority}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 line-clamp-3 text-xs text-kalika-cream/40"><Markd content={ann.content} /></p>
                  <p className="mt-1 text-[10px] text-kalika-cream/20">
                    {new Date(ann.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePin(ann)}
                    title={ann.is_pinned ? 'Unpin' : 'Pin'}
                    className={`rounded-lg border p-1.5 transition-colors ${ann.is_pinned
                      ? 'border-kalika-gold/30 bg-kalika-gold/10 text-kalika-gold'
                      : 'border-kalika-cream/10 bg-kalika-cream/5 text-kalika-cream/30 hover:text-kalika-gold'
                      }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${ann.is_pinned ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={() => openEdit(ann)}
                    className="rounded-lg border border-kalika-gold/15 bg-kalika-gold/5 p-1.5 text-kalika-gold/60 transition-colors hover:text-kalika-gold"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => deleteAnnouncement(ann)}
                    className="rounded-lg border border-red-500/15 bg-red-500/5 p-1.5 text-red-400/60 transition-colors hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>


      {/* ═══ Modal ═══ */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 pt-20">
          <div className="w-full max-w-lg rounded-2xl border border-kalika-gold/15 bg-kalika-bg p-6 shadow-2xl animate-fadeInUp">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-kalika-gold">
                {editingId ? 'Edit Announcement' : 'New Announcement'}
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
              <div>
                <label className="admin-label">Title *</label>
                <input required value={form.title} onChange={(e) => updateForm('title', e.target.value)} className="admin-input" />
              </div>

              <div>
                <label className="admin-label">Content *</label>
                <textarea required rows={4} value={form.content} onChange={(e) => updateForm('content', e.target.value)} className="admin-input resize-none" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="admin-label">Priority</label>
                  <select value={form.priority} onChange={(e) => updateForm('priority', e.target.value as AnnouncementPriority)} className="admin-input">
                    <option value="normal">Normal</option>
                    <option value="important">Important</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="flex cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={form.is_pinned}
                      onChange={(e) => updateForm('is_pinned', e.target.checked)}
                      className="h-4 w-4 rounded border-kalika-gold/30 bg-kalika-bg accent-kalika-gold"
                    />
                    <span className="text-sm text-kalika-cream/60">Pin to top</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={form.is_published}
                      onChange={(e) => updateForm('is_published', e.target.checked)}
                      className="h-4 w-4 rounded border-kalika-gold/30 bg-kalika-bg accent-kalika-gold"
                    />
                    <span className="text-sm text-kalika-cream/60">Publish immediately</span>
                  </label>
                </div>
              </div>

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
                  {editingId ? 'Save Changes' : 'Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
