"use client";

import { useState } from "react";
import { ListVideo, Film, Tv, LayoutGrid, Loader2, Trash2 } from "lucide-react";
import { MediaCard } from "@/components/cards/MediaCard";
import { useGetWatchlistQuery, useDeleteWatchlistItemMutation } from "@/src/store/api/watchListApi";

type StatusFilter = "all" | "watching" | "watched" | "plan_to_watch" | "dropped";
type TypeFilter = "all" | "movie" | "tv";

export default function TrackerPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("watching");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");

  const { data: watchlistData = [], isLoading, isError } = useGetWatchlistQuery();
  const [deleteWatchlistItem] = useDeleteWatchlistItemMutation();

  // Filter Logic
  const filteredData = watchlistData.filter((item) => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const mediaType = item.media_type === "series" ? "tv" : item.media_type;
    const matchesType = typeFilter === "all" || mediaType === typeFilter;
    return matchesStatus && matchesType;
  });

  return (
    <main className="flex min-h-screen flex-col bg-ink pt-12 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
          <div>
            <h1 className="flex items-center space-x-3 font-display text-3xl font-bold tracking-wide text-bone md:text-4xl">
              <ListVideo className="h-8 w-8 text-marquee-gold" strokeWidth={2} />
              <span>Your Tracker</span>
            </h1>
            <p className="mt-2 text-smoke">Manage your cinematic database and episode progress.</p>
          </div>
          <span className="font-mono text-sm text-smoke">
            {filteredData.length} {filteredData.length === 1 ? 'Title' : 'Titles'}
          </span>
        </div>

        {/* Filters (Pill Navigation) */}
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          
          {/* Status Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {(["all", "watching", "watched", "plan_to_watch", "dropped"] as StatusFilter[]).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
                  statusFilter === status
                    ? "border-hairline bg-charcoal text-bone shadow-sm"
                    : "border-transparent text-smoke hover:bg-ink/50 hover:text-bone"
                }`}
              >
                {status.replace(/_/g, " ")}
              </button>
            ))}
          </div>

          {/* Divider for Mobile */}
          <div className="h-px w-full bg-hairline lg:hidden" />

          {/* Type Filters */}
          <div className="flex items-center rounded-lg border border-hairline bg-ink p-1">
            <button
              onClick={() => setTypeFilter("all")}
              className={`flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm transition-colors ${
                typeFilter === "all" ? "bg-charcoal text-bone" : "text-smoke hover:text-bone"
              }`}
            >
              <LayoutGrid className="h-4 w-4" strokeWidth={1.5} />
              <span>All</span>
            </button>
            <button
              onClick={() => setTypeFilter("movie")}
              className={`flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm transition-colors ${
                typeFilter === "movie" ? "bg-charcoal text-bone" : "text-smoke hover:text-bone"
              }`}
            >
              <Film className="h-4 w-4" strokeWidth={1.5} />
              <span>Movies</span>
            </button>
            <button
              onClick={() => setTypeFilter("tv")}
              className={`flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm transition-colors ${
                typeFilter === "tv" ? "bg-charcoal text-bone" : "text-smoke hover:text-bone"
              }`}
            >
              <Tv className="h-4 w-4" strokeWidth={1.5} />
              <span>TV Shows</span>
            </button>
          </div>
        </div>

        {/* Media Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center pt-20 text-center animate-in fade-in duration-500">
            <Loader2 className="h-10 w-10 animate-spin text-steel" strokeWidth={1.5} />
            <p className="mt-4 text-smoke">Loading your tracker...</p>
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center pt-20 text-center animate-in fade-in duration-500 text-red-500">
            Failed to load watchlist. Make sure your server is running.
          </div>
        ) : filteredData.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {filteredData.map((media) => (
              <div key={media.id} className="relative group/card flex justify-center w-48 animate-in fade-in zoom-in-95 duration-500">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    deleteWatchlistItem(media.id);
                  }}
                  className="absolute -right-3 -top-3 z-20 flex h-8 w-8 scale-0 items-center justify-center rounded-full bg-red-500/90 text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-red-600 group-hover/card:scale-100 group-hover/card:opacity-100"
                  title="Remove from watchlist"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <MediaCard 
                  id={media.media_id}
                  title={media.title}
                  type={media.media_type === "series" ? "tv" : "movie"}
                  imageUrl={media.poster_url}
                  status={media.status}
                  episodeLabel={media.season && media.episode ? `S${media.season} E${media.episode}` : undefined}
                />
              </div>
            ))}
          </div>
        ) : (
          // Empty State
          <div className="flex flex-col items-center justify-center pt-20 text-center animate-in fade-in duration-500">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-hairline bg-charcoal">
              <ListVideo className="h-6 w-6 text-smoke" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-xl font-bold tracking-wide text-bone">No titles found</h2>
            <p className="mt-2 text-smoke">
              You haven't added any {typeFilter !== "all" ? typeFilter === "movie" ? "movies" : "TV shows" : "titles"} to this list yet.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}