import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = 'Something went wrong while loading data.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
        <AlertTriangle className="h-10 w-10 text-red-400/70" />
      </div>
      <h3 className="mb-1 font-serif text-lg font-semibold text-kalika-cream/70">
        Oops!
      </h3>
      <p className="mb-6 max-w-sm text-sm text-kalika-cream/40">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-lg border border-kalika-gold/30 bg-kalika-gold/10 px-5 py-2.5 text-sm font-medium text-kalika-gold transition-all hover:bg-kalika-gold/20 hover:border-kalika-gold/50"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
      )}
    </div>
  );
}
