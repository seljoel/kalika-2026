import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: React.ReactNode;
}

export default function EmptyState({
  title = 'Nothing here yet',
  message = 'Check back soon for updates.',
  icon,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 rounded-2xl border border-kalika-gold/10 bg-kalika-surface p-5">
        {icon ?? <Inbox className="h-10 w-10 text-kalika-gold/40" />}
      </div>
      <h3 className="mb-1 font-serif text-lg font-semibold text-kalika-cream/70">{title}</h3>
      <p className="max-w-sm text-sm text-kalika-cream/40">{message}</p>
    </div>
  );
}
