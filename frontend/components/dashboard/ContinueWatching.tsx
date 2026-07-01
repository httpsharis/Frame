// components/dashboard/continue-watching.tsx
'use client';

import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { WatchlistItem } from '@/store/features/watchlist/watchlist.types';

interface ContinueWatchingProps {
  items: WatchlistItem[];
  onEpisodeChange?: (id: string, newEpisode: number) => void;
  onSeasonChange?: (id: string, newSeason: number) => void;
}

export function ContinueWatching({ items, onEpisodeChange, onSeasonChange }: ContinueWatchingProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="space-y-4 pt-4">
      <h2 className="text-lg font-semibold tracking-tight text-zinc-50">
        Continue Watching
      </h2>

      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative h-[220px] w-[380px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950 transition-all hover:border-white/[0.15] hover:shadow-xl hover:shadow-black/50"
          >
            {/* Edge-to-Edge Poster */}
            <Image
              src={item.poster || "/placeholder-poster.png"}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Gradient Shadow to ensure text is readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            {/* Floating Glass Panel */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.05] p-3 backdrop-blur-md">
              <div className="flex flex-col">
                <h3 className="line-clamp-1 text-sm font-semibold text-white shadow-black drop-shadow-md">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-white/70">
                  {item.mediaType === 'tv' 
                    ? `S${item.season || 1} • Ep ${item.episode || 1}` 
                    : `Watched ${item.episode || 1} time(s)`}
                </p>
              </div>

              {/* Stepper Controls */}
              <div className="flex flex-col gap-1 items-end">
                {/* Season Stepper (Only for TV) */}
                {item.mediaType === 'tv' && (
                  <div className="flex items-center gap-1 rounded-lg bg-black/40 p-0.5 ring-1 ring-white/10">
                    <span className="pl-2 pr-1 text-[10px] font-bold text-white/60 tracking-wider">S</span>
                    <button
                      onClick={() => onSeasonChange?.(item.id, Math.max(1, (item.season || 1) - 1))}
                      disabled={(item.season || 1) <= 1}
                      className="flex h-5 w-5 items-center justify-center rounded text-white/60 transition-all hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                      <Minus size={12} strokeWidth={3} />
                    </button>
                    <span className="min-w-[1.5ch] text-center text-xs font-bold text-white">
                      {item.season || 1}
                    </span>
                    <button
                      onClick={() => onSeasonChange?.(item.id, (item.season || 1) + 1)}
                      className="flex h-5 w-5 items-center justify-center rounded text-white/60 transition-all hover:bg-white/10 hover:text-white"
                    >
                      <Plus size={12} strokeWidth={3} />
                    </button>
                  </div>
                )}

                {/* Episode Stepper */}
                <div className="flex items-center gap-1 rounded-lg bg-black/40 p-0.5 ring-1 ring-white/10">
                  {item.mediaType === 'tv' && <span className="pl-2 pr-1 text-[10px] font-bold text-white/60 tracking-wider">E</span>}
                  <button
                    onClick={() => onEpisodeChange?.(item.id, Math.max(1, (item.episode || 1) - 1))}
                    disabled={(item.episode || 1) <= 1}
                    className="flex h-5 w-5 items-center justify-center rounded text-white/60 transition-all hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <Minus size={12} strokeWidth={3} />
                  </button>
                  <span className="min-w-[1.5ch] text-center text-xs font-bold text-white">
                    {item.episode || 1}
                  </span>
                  <button
                    onClick={() => onEpisodeChange?.(item.id, (item.episode || 1) + 1)}
                    className="flex h-5 w-5 items-center justify-center rounded text-white/60 transition-all hover:bg-white/10 hover:text-white"
                  >
                    <Plus size={12} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}