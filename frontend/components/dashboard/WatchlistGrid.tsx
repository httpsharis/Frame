// components/dashboard/watchlist-grid.tsx
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Info, Plus } from "lucide-react";
import type { WatchlistItem, WatchStatus } from '@/store/features/watchlist/watchlist.types';

interface WatchlistGridProps {
  items: WatchlistItem[];
  onStatusChange?: (id: string, status: WatchStatus) => void;
  isLoading?: boolean;
}

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  watching: { label: 'Watching', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  plan_to_watch: { label: 'Planned', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
  completed: { label: 'Completed', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  dropped: { label: 'Dropped', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
};

export function WatchlistGrid({ items, onStatusChange }: WatchlistGridProps) {
  const safeItems = items || [];

  return (
    <section className="space-y-6 pt-4">
      <Tabs defaultValue="all" className="w-full">
        {/* Minimalist Header & Tabs */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-50">
            Your Master List
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <TabsList className="flex h-auto flex-wrap items-center justify-start gap-2 bg-transparent p-0">
              {['all', 'watching', 'plan_to_watch', 'completed'].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="rounded-full px-4 py-1.5 text-sm font-medium text-zinc-400 transition-all focus-visible:outline-none data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-50"
                >
                  {tab === 'all' ? 'All' : STATUS_CONFIG[tab].label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Add to List Button */}
            <button className="flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-1.5 text-sm font-semibold text-zinc-900 transition-all hover:bg-white hover:scale-105">
              <Plus size={16} strokeWidth={2.5} />
              Add to List
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        <TabsContent value="all" className="mt-0 outline-none"><PosterGrid items={safeItems} onStatusChange={onStatusChange} /></TabsContent>
        <TabsContent value="watching" className="mt-0 outline-none"><PosterGrid items={safeItems.filter(i => i.status === "watching")} onStatusChange={onStatusChange} /></TabsContent>
        <TabsContent value="plan_to_watch" className="mt-0 outline-none"><PosterGrid items={safeItems.filter(i => i.status === "plan_to_watch")} onStatusChange={onStatusChange} /></TabsContent>
        <TabsContent value="completed" className="mt-0 outline-none"><PosterGrid items={safeItems.filter(i => i.status === "completed")} onStatusChange={onStatusChange} /></TabsContent>
      </Tabs>
    </section>
  );
}

// Sub-Component: The Grid
function PosterGrid({ items, onStatusChange }: { items: WatchlistItem[], onStatusChange?: (id: string, status: WatchStatus) => void }) {
  if (items.length === 0) {
    return (
      <div className="flex w-full py-24 items-center justify-center rounded-2xl border border-dashed border-white/[0.08] bg-zinc-950/30">
        <p className="text-sm text-zinc-500">Your list is looking a bit empty.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 min-[500px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {items.map((item) => {
        const config = STATUS_CONFIG[item.status] || STATUS_CONFIG.watching;

        return (
          <div
            key={item.id}
            className="group relative aspect-[2/3] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950 transition-all duration-300 hover:border-white/[0.2] hover:shadow-xl hover:shadow-black/40"
          >
            {/* Poster */}
            <Image
              src={item.poster || "/placeholder-poster.png"}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Status Pill Badge */}
            <div className={`absolute right-2 top-2 z-10 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wide backdrop-blur-md ${config.color}`}>
              {config.label}
            </div>

            {/* Gradient Overlay for Title */}
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 to-transparent p-3 pt-12">
              <h3 className="line-clamp-1 text-sm font-semibold text-zinc-50">{item.title}</h3>
            </div>

            {/* Glass Hover Actions */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-black/60 p-4 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
              <div className="relative w-full">
                <select
                  value={item.status}
                  onChange={(e) => onStatusChange?.(item.id, e.target.value as WatchStatus)}
                  className="w-full cursor-pointer appearance-none rounded-lg bg-zinc-800/80 py-2 pl-3 pr-8 text-xs font-semibold text-zinc-50 outline-none ring-1 ring-white/10 transition-all hover:bg-zinc-700 focus:ring-2 focus:ring-zinc-400"
                >
                  <option value="watching">Watching</option>
                  <option value="plan_to_watch">Plan to Watch</option>
                  <option value="completed">Completed</option>
                  <option value="dropped">Dropped</option>
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              </div>
              <Link href={`/title/${item.id}`} className="w-full">
                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 py-2 text-xs font-semibold text-zinc-50 ring-1 ring-white/10 transition-all hover:bg-white/20">
                  <Info size={14} /> Details
                </button>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}