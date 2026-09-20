import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../ui/LoadingSpinner';
import { ShieldX } from 'lucide-react';
import type { UserRole } from '../../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner fullPage message="Checking authentication..." />;
  }

  // Not logged in → redirect to login
  if (!user || !profile) {
    return <Navigate to="/admin/login" replace />;
  }

  // Role check: super_admin can access everything; admin cannot access super_admin-only pages
  if (requiredRole === 'super_admin' && profile.role !== 'super_admin') {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
          <ShieldX className="h-10 w-10 text-red-400/70" />
        </div>
        <h2 className="font-serif text-xl font-bold text-kalika-cream">Access Denied</h2>
        <p className="max-w-sm text-sm text-kalika-cream/40">
          You need super admin privileges to access this page.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
