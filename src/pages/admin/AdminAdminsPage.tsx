import { useState, type FormEvent } from 'react';
import { Users, Plus, Loader2, AlertCircle, CheckCircle2, Shield, ShieldCheck } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useSupabaseQuery } from '../../hooks/useSupabase';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import EmptyState from '../../components/ui/EmptyState';
import type { Profile } from '../../types';

export default function AdminAdminsPage() {
  const { data: profiles, loading, error, refetch } = useSupabaseQuery<Profile>(
    'profiles',
    'id, email, role, created_at',
    (q) => (q as any).order('created_at', { ascending: false })
  );

  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setSuccess(null);
    setSubmitting(true);

    // Create auth user via signUp (client-side safe, no service role key needed)
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      setFormError(signUpError.message);
      setSubmitting(false);
      return;
    }

    if (signUpData.user) {
      // Insert profile row with 'admin' role
      const { error: profileError } = await supabase.from('profiles').insert({
        id: signUpData.user.id,
        email,
        role: 'admin',
      });

      if (profileError) {
        setFormError(`User created but profile insert failed: ${profileError.message}`);
        setSubmitting(false);
        return;
      }
    }

    setSubmitting(false);
    setSuccess(`Admin account created for ${email}`);
    setEmail('');
    setPassword('');
    setShowForm(false);
    refetch();
  }

  if (loading) return <LoadingSpinner message="Loading admins..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="animate-fadeInUp">
      <title>Admins - Kalika admin</title>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-3 font-serif text-2xl font-bold text-kalika-gold">
            <Users className="h-7 w-7" />
            Manage Admins
          </h1>
          <p className="text-sm text-kalika-cream/40">Super admin only — invite and manage admin accounts</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setFormError(null); setSuccess(null); }}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold px-4 py-2.5 text-sm font-semibold text-kalika-bg shadow-lg shadow-kalika-gold/20 transition-all hover:shadow-kalika-gold/40"
        >
          <Plus className="h-4 w-4" />
          Create Admin
        </button>
      </div>

      {success && (
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3 text-sm text-green-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {success}
        </div>
      )}

      {/* Create form */}
      {showForm && (
        <div className="mb-6 rounded-xl border border-kalika-gold/15 bg-kalika-surface p-6 animate-fadeIn">
          <h2 className="mb-4 font-serif text-lg font-semibold text-kalika-cream">Create New Admin</h2>

          {formError && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-2 text-sm text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {formError}
            </div>
          )}

          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="admin-label">Email *</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@tkmce.ac.in"
                  className="admin-input"
                />
              </div>
              <div>
                <label className="admin-label">Password *</label>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="admin-input"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold px-5 py-2 text-sm font-semibold text-kalika-bg disabled:opacity-50"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Create Account
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-kalika-gold/15 px-4 py-2 text-sm text-kalika-cream/50 hover:text-kalika-cream"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Admin list */}
      {profiles.length === 0 ? (
        <EmptyState title="No admins" message="Create your first admin account." />
      ) : (
        <div className="space-y-2">
          {profiles.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-4 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-4"
            >
              {/* Avatar */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-kalika-gold/10 text-sm font-bold text-kalika-gold">
                {p.email.charAt(0).toUpperCase()}
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-kalika-cream">{p.email}</p>
                <p className="text-[10px] text-kalika-cream/30">
                  Joined {new Date(p.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
              </div>

              {/* Role badge */}
              <div
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${p.role === 'super_admin'
                  ? 'border-kalika-gold/30 bg-kalika-gold/10 text-kalika-gold'
                  : 'border-kalika-cream/15 bg-kalika-cream/5 text-kalika-cream/50'
                  }`}
              >
                {p.role === 'super_admin' ? (
                  <ShieldCheck className="h-3.5 w-3.5" />
                ) : (
                  <Shield className="h-3.5 w-3.5" />
                )}
                {p.role === 'super_admin' ? 'Super Admin' : 'Admin'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
