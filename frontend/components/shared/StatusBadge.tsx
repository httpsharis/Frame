// components/shared/StatusBadge.tsx

import { Badge } from '@/components/ui/badge';
import type { WatchStatus } from '@/store/features/watchlist/watchlist.types';

interface StatusBadgeProps {
  status: WatchStatus;
  className?: string;
}

const statusConfig: Record<WatchStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; className: string }> = {
  watching: {
    label: 'Watching',
    variant: 'default',
    className: 'bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 border-blue-500/20',
  },
  watched: {
    label: 'Watched',
    variant: 'default',
    className: 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border-emerald-500/20',
  },
  completed: { // Added this block
    label: 'Completed',
    variant: 'default',
    className: 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border-emerald-500/20',
  },
  plan_to_watch: {
    label: 'Plan to Watch',
    variant: 'default',
    className: 'bg-amber-500/15 text-amber-400 hover:bg-amber-500/25 border-amber-500/20',
  },
  dropped: {
    label: 'Dropped',
    variant: 'destructive',
    className: 'bg-red-500/15 text-red-400 hover:bg-red-500/25 border-red-500/20',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge 
      variant={config.variant} 
      className={`pointer-events-none border font-medium capitalize ${config.className} ${className || ''}`}
    >
      {config.label}
    </Badge>
  );
}