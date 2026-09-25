import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Lock, Mail, Loader2, AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const { user, profile, loading: authLoading, signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Already logged in with a valid profile → go to dashboard
  if (!authLoading && user && profile) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const { error: err } = await signIn(email, password);
    if (err) {
      setError(err);
      setSubmitting(false);
    }
    // On success, the auth state change will trigger re-render → Navigate above
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <title>Login - Kalika admin</title>
      <div className="w-full max-w-md animate-fadeInUp">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-1 font-serif text-3xl font-bold text-kalika-gold">KALIKA</h1>
          <p className="text-sm text-kalika-cream/40">Admin Portal</p>
        </div>

        {/* Login card */}
        <div className="rounded-2xl border border-kalika-gold/15 bg-kalika-surface p-8">
          <h2 className="mb-6 text-center font-serif text-xl font-semibold text-kalika-cream">
            Sign In
          </h2>

          {error && (
            <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-kalika-cream/40">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-kalika-cream/25" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@tkmce.ac.in"
                  className="w-full rounded-lg border border-kalika-gold/15 bg-kalika-bg py-2.5 pl-10 pr-4 text-sm text-kalika-cream placeholder-kalika-cream/20 outline-none transition-colors focus:border-kalika-gold/40 focus:ring-1 focus:ring-kalika-gold/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-kalika-cream/40">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-kalika-cream/25" />
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-kalika-gold/15 bg-kalika-bg py-2.5 pl-10 pr-4 text-sm text-kalika-cream placeholder-kalika-cream/20 outline-none transition-colors focus:border-kalika-gold/40 focus:ring-1 focus:ring-kalika-gold/20"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-kalika-gold to-kalika-warmgold py-3 text-sm font-semibold text-kalika-bg shadow-lg shadow-kalika-gold/20 transition-all hover:shadow-kalika-gold/40 disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-kalika-cream/20">
          KALIKA 2026 · TKM College of Engineering
        </p>
      </div>
    </div>
  );
}
