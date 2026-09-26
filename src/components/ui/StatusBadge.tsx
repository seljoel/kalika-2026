import type { EventStatus } from '../../types';

interface StatusBadgeProps {
  status: EventStatus;
  spotRegistration?: boolean;
  className?: string;
  registrations_closed: boolean;
}

const statusConfig: Record<EventStatus, { label: string; classes: string }> = {
  upcoming: {
    label: 'Upcoming',
    classes: 'border-kalika-gold/50 text-kalika-gold bg-kalika-gold/10',
  },
  ongoing: {
    label: 'Happening Now',
    classes: 'border-green-500/50 text-green-400 bg-green-500/10 animate-pulse-gold',
  },
  results_pending: {
    label: 'Results Pending',
    classes: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
  },
  results_published: {
    label: 'Results Published',
    classes: 'border-kalika-cream/20 text-kalika-cream/50 bg-kalika-cream/5',
  },
};

export default function StatusBadge({ status, spotRegistration, registrations_closed, className = '' }: StatusBadgeProps) {
  const config = statusConfig[status];
  const isClosed = status === 'ongoing' && registrations_closed;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase ${config.classes}`}
      >
        {status === 'ongoing' && (
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
          </span>
        )}
        {config.label}{isClosed && <span> (REGISTRATION CLOSED)</span>}
      </span>
      {spotRegistration && (
        <span className="inline-flex items-center rounded-full border border-kalika-warmgold/40 bg-kalika-warmgold/10 px-2.5 py-1 text-xs font-medium text-kalika-warmgold">
          Spot Reg
        </span>
      )}
    </div>
  );
}
