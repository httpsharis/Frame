"use client";

import { User, Film, Tv, Play, Check, Clock, Settings, LayoutGrid } from "lucide-react";
import { useProfile } from "@/hooks/useProfile";
import { useGetWatchlistStatsQuery, useGetWatchlistQuery } from "@/store/features/watchlist/watchlist.api";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import Image from "next/image";
import { MediaCard } from "@/components/shared/MediaCard";

export default function ProfilePage() {
  const { profile, isLoading: isProfileLoading } = useProfile();
  const { data: stats, isLoading: isStatsLoading } = useGetWatchlistStatsQuery();
  const { data: watchlist = [], isLoading: isWatchlistLoading } = useGetWatchlistQuery();

  // Formatting date
  const joinedDate = profile?.joinedAt 
    ? new Date(profile.joinedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "Recently";

  // Reverse watchlist for most recent activity (since new additions are appended)
  const recentActivity = [...watchlist].reverse().slice(0, 4);
  const totalWatched = (stats?.completed || 0);

  return (
    <main className="flex min-h-screen flex-col pt-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="container mx-auto px-4 md:px-8 space-y-12">
        
        {/* Profile Header */}
        <div className="flex flex-col items-start justify-between space-y-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:space-y-0">
          <div className="flex items-center space-x-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-zinc-900 shadow-xl">
              <User className="h-10 w-10 text-zinc-500" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-50 md:text-4xl">
                {isProfileLoading ? <Skeleton className="h-10 w-48 rounded-md bg-zinc-800" /> : profile?.name || "Cinephile"}
              </h1>
              <div className="mt-2 text-sm font-medium text-zinc-400">
                {isProfileLoading ? <Skeleton className="inline-block h-4 w-32 rounded-md bg-zinc-800" /> : <>@{profile?.username || "user"} • Joined {joinedDate}</>}
              </div>
            </div>
          </div>
          <button className="flex items-center space-x-2 rounded-full border border-white/10 bg-zinc-900/50 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition-all hover:bg-white/10 hover:text-white">
            <Settings className="h-4 w-4" strokeWidth={2} />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="space-y-6">
          <h2 className="flex items-center space-x-2 text-xl font-bold tracking-tight text-zinc-50">
            <LayoutGrid className="h-5 w-5 text-amber-400" strokeWidth={2.5} />
            <span>Lifetime Stats</span>
          </h2>
          
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            
            {/* Total Watched */}
            <div className="group relative flex flex-col justify-center overflow-hidden rounded-2xl border border-emerald-500/30 bg-emerald-950/20 px-6 py-6 transition-all hover:scale-[1.02] hover:shadow-lg hover:border-emerald-500/50">
              <Check className="absolute -bottom-6 -right-4 h-32 w-32 -rotate-12 text-emerald-500/5 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110" />
              <span className="relative z-10 text-sm font-medium text-emerald-400">Total Completed</span>
              <span className="relative z-10 mt-1 text-3xl font-bold tracking-tight text-zinc-50">
                {isStatsLoading ? <Skeleton className="h-9 w-16 bg-zinc-800/50 rounded-md" /> : totalWatched}
              </span>
            </div>

            {/* Watching */}
            <div className="group relative flex flex-col justify-center overflow-hidden rounded-2xl border border-blue-500/30 bg-blue-950/20 px-6 py-6 transition-all hover:scale-[1.02] hover:shadow-lg hover:border-blue-500/50">
              <Play className="absolute -bottom-6 -right-4 h-32 w-32 -rotate-12 text-blue-500/5 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110" />
              <span className="relative z-10 text-sm font-medium text-blue-400">Currently Watching</span>
              <span className="relative z-10 mt-1 text-3xl font-bold tracking-tight text-zinc-50">
                {isStatsLoading ? <Skeleton className="h-9 w-16 bg-zinc-800/50 rounded-md" /> : stats?.watching || 0}
              </span>
            </div>

            {/* Plan to Watch */}
            <div className="group relative flex flex-col justify-center overflow-hidden rounded-2xl border border-amber-500/30 bg-amber-950/20 px-6 py-6 transition-all hover:scale-[1.02] hover:shadow-lg hover:border-amber-500/50">
              <Clock className="absolute -bottom-6 -right-4 h-32 w-32 -rotate-12 text-amber-500/5 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110" />
              <span className="relative z-10 text-sm font-medium text-amber-400">Plan to Watch</span>
              <span className="relative z-10 mt-1 text-3xl font-bold tracking-tight text-zinc-50">
                {isStatsLoading ? <Skeleton className="h-9 w-16 bg-zinc-800/50 rounded-md" /> : stats?.planned || 0}
              </span>
            </div>

            {/* Total Movies/Shows */}
            <div className="group relative flex flex-col justify-center overflow-hidden rounded-2xl border border-purple-500/30 bg-purple-950/20 px-6 py-6 transition-all hover:scale-[1.02] hover:shadow-lg hover:border-purple-500/50">
              <Film className="absolute -bottom-6 -right-4 h-32 w-32 -rotate-12 text-purple-500/5 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110" />
              <span className="relative z-10 text-sm font-medium text-purple-400">Library Size</span>
              <span className="relative z-10 mt-1 text-3xl font-bold tracking-tight text-zinc-50">
                {isStatsLoading ? <Skeleton className="h-9 w-16 bg-zinc-800/50 rounded-md" /> : (stats?.totalMovies || 0) + (stats?.totalTv || 0)}
              </span>
            </div>

          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold tracking-tight text-zinc-50">Recent Additions</h2>
          
          {isWatchlistLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-20 w-full rounded-2xl bg-zinc-900/50 border border-white/5" />)}
            </div>
          ) : recentActivity.length === 0 ? (
            <div className="flex h-32 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-zinc-950/50">
              <p className="text-sm text-zinc-500">No activity yet. Add something to your list!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {recentActivity.map((activity) => (
                <MediaCard
                  key={activity.id}
                  id={activity.id}
                  title={activity.title}
                  type={activity.mediaType}
                  imageUrl={activity.posterUrl}
                  currentStatus={activity.status}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}