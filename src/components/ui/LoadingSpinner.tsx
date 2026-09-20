import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
  fullPage?: boolean;
}

export default function LoadingSpinner({ message = 'Loading...', fullPage = false }: LoadingSpinnerProps) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className="h-12 w-12 rounded-full border-2 border-kalika-gold/20" />
        <Loader2 className="absolute inset-0 h-12 w-12 animate-spin text-kalika-gold" />
      </div>
      <p className="text-sm font-medium text-kalika-cream/50">{message}</p>
    </div>
  );

  if (fullPage) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">{content}</div>
    );
  }

  return <div className="flex items-center justify-center py-16">{content}</div>;
}

/* Skeleton loader for cards */
export function SkeletonCard() {
  return (
    <div className="animate-shimmer rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5">
      <div className="mb-3 h-4 w-3/4 rounded bg-kalika-maroon" />
      <div className="mb-2 h-3 w-1/2 rounded bg-kalika-maroon" />
      <div className="mb-4 h-3 w-full rounded bg-kalika-maroon" />
      <div className="flex gap-2">
        <div className="h-6 w-16 rounded-full bg-kalika-maroon" />
        <div className="h-6 w-20 rounded-full bg-kalika-maroon" />
      </div>
    </div>
  );
}
