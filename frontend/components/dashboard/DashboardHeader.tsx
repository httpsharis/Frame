// components/dashboard/dashboard-header.tsx
'use client';

import { Play, Check, Clock } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { WatchlistStats } from '@/store/features/watchlist/watchlist.types';

interface DashboardHeaderProps {
  userName?: string | null;
  userUsername?: string | null;
  stats: WatchlistStats;
  isLoading?: boolean;
}

const STAT_CONFIG = [
  {
    key: 'watching' as const,
    label: 'Watching',
    subtitle: 'In progress',
    icon: Play,
    color: 'text-blue-400',
    borderColor: 'border-blue-500/30',
    bgGlow: 'bg-blue-950/20',
    bgIcon: 'text-blue-500/5'
  },
  {
    key: 'completed' as const,
    label: 'Completed',
    subtitle: 'All done',
    icon: Check,
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500/30',
    bgGlow: 'bg-emerald-950/20',
    bgIcon: 'text-emerald-500/5'
  },
  {
    key: 'planned' as const,
    label: 'Planned',
    subtitle: 'Up next',
    icon: Clock,
    color: 'text-amber-400',
    borderColor: 'border-amber-500/30',
    bgGlow: 'bg-amber-950/20',
    bgIcon: 'text-amber-500/5'
  },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 5) return 'Still up';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardHeader({ userName, userUsername, stats, isLoading }: DashboardHeaderProps) {
  return (
    <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* User Info */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          {isLoading ? (
            <Skeleton className="h-9 w-64 rounded-md bg-zinc-800" />
          ) : (
            <>
              <span className="text-zinc-400">{getGreeting()}, </span>
              {userName || 'User'}
            </>
          )}
        </h1>
        <div className="text-sm font-medium text-zinc-400">
          Here is your cinematic overview, {isLoading ? <Skeleton className="inline-block h-4 w-20 rounded-md bg-zinc-800" /> : <span className="text-zinc-500">@{userUsername || 'user'}</span>}
        </div>
      </div>

      {/* Glassmorphism Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {STAT_CONFIG.map(({ key, label, subtitle, icon: Icon, color, borderColor, bgGlow, bgIcon }) => (
          <div
            key={key}
            className={cn(
              'group relative flex h-[120px] flex-col justify-center overflow-hidden rounded-2xl border',
              'transition-all duration-300 hover:scale-[1.02] hover:shadow-lg',
              borderColor,
              bgGlow
            )}
          >
            {/* Massive Faded Background Icon */}
            <Icon
              className={cn("absolute -bottom-6 -right-4 h-32 w-32 -rotate-12 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110", bgIcon)}
              strokeWidth={2.5}
            />

            <div className="relative z-10 px-6">
              <p className={cn("text-sm font-medium mb-1", color)}>{label}</p>
              {isLoading ? (
                <Skeleton className="h-8 w-12 rounded-md bg-zinc-800/50" />
              ) : (
                <p className="text-3xl font-bold tracking-tight text-zinc-50">
                  {stats[key].toLocaleString()}
                </p>
              )}
              <p className="mt-1 text-xs text-zinc-500">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}