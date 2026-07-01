"use client";

import { useState, useEffect, use } from "react";
import Image from "next/image";
import { Star, Clock, Calendar, ChevronDown, Check, Plus, Minus } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useGetMediaDetailsQuery } from "@/store/features/omdb/omdb.api";
import { 
  useGetWatchlistQuery,
  useAddToWatchlistMutation,
  useUpdateWatchlistItemMutation
} from "@/store/features/watchlist/watchlist.api";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function TitleDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;

  // 1. RTK Query handles fetching, caching, and loading states automatically!
  const { data: media, isLoading, isError } = useGetMediaDetailsQuery(id);

  // Local tracking state
  const [status, setStatus] = useState<"plan_to_watch" | "watching" | "watched" | "dropped">("plan_to_watch");
  const [episode, setEpisode] = useState(1);
  const [season, setSeason] = useState(1);

  // Watchlist & Mutations
  const { data: watchlist } = useGetWatchlistQuery();
  const existingItem = watchlist?.find(item => item.id === id);
  const [addToWatchlist, { isLoading: isSaving }] = useAddToWatchlistMutation();
  const [updateItem, { isLoading: isUpdating }] = useUpdateWatchlistItemMutation();

  // Sync state with existing item
  useEffect(() => {
    if (existingItem) {
      setStatus(existingItem.status as any);
      setEpisode(existingItem.episode || 1);
      setSeason(existingItem.season || 1);
    }
  }, [existingItem]);

  // Create the save handler
  const handleStatusChange = async (newStatus: "plan_to_watch" | "watching" | "watched" | "dropped") => {
    setStatus(newStatus); // Update UI instantly

    if (!media) return;

    try {
      if (existingItem) {
        // Use the IMDB ID for routing, our new Next.js route uses media_id internally
        await updateItem({
          id: existingItem.id,
          status: newStatus,
        }).unwrap();
        console.log(`Successfully updated ${media.title} status to ${newStatus}!`);
      } else {
        await addToWatchlist({
          id: media.id,
          title: media.title,
          type: media.type === "tv" ? "tv" : "movie",
          poster: media.posterUrl,
          status: newStatus,
        }).unwrap();
        console.log(`Successfully saved ${media.title} to watchlist!`);
      }
    } catch (error: any) {
      // JSON.stringify forces the hidden RTK Query network error to reveal itself
      console.error("Failed to save to database:", JSON.stringify(error, null, 2));
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-marquee-gold border-t-transparent" />
      </div>
    );
  }

  if (isError || !media) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ink text-bone">
        <h2 className="font-display text-2xl font-bold">Title not found</h2>
        <p className="text-smoke">We couldn't load the details for this media.</p>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-ink pb-20">

      {/* Cinematic Hero Header */}
      <section className="relative w-full pt-12 md:pt-20">
        <div className="absolute inset-0 z-0 h-[60vh] min-h-[400px] w-full overflow-hidden">
          <Image
            src={media.backdropUrl}
            alt="Backdrop"
            fill
            sizes="100vw"
            className="object-cover opacity-20 blur-3xl"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-10 md:flex-row md:items-end">

            {/* Poster */}
            <div className="group relative aspect-[2/3] w-48 shrink-0 overflow-hidden rounded-md border border-hairline bg-charcoal shadow-2xl md:w-64">
              <Image
                src={media.posterUrl}
                alt={media.title}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Title & Actions */}
            <div className="flex w-full flex-col pb-2">
              <h1 className="font-display text-4xl font-bold tracking-wide text-bone md:text-5xl lg:text-6xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                {media.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-smoke animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                <div className="flex items-center space-x-1.5 text-marquee-gold">
                  <Star className="h-4 w-4 fill-marquee-gold" />
                  <span className="font-display font-bold">{media.rating}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Calendar className="h-4 w-4" strokeWidth={1.5} />
                  <span className="font-mono">{media.releaseYear}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Clock className="h-4 w-4" strokeWidth={1.5} />
                  <span className="font-mono">{media.runtime}</span>
                </div>
              </div>

              {/* UNIVERSAL TRACKING BLOCK */}
              <div className="mt-8 flex items-center space-x-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center space-x-2 rounded-md bg-bone px-6 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white outline-none">
                    {status === "watched" && <Check className="h-4 w-4" strokeWidth={2} />}
                    <span className="capitalize">{status.replace(/_/g, " ")}</span>
                    <ChevronDown className="h-4 w-4" strokeWidth={2} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48 border border-hairline bg-charcoal text-bone">
                    <DropdownMenuItem onClick={() => handleStatusChange("watching")} className="cursor-pointer focus:bg-hairline focus:text-steel">
                      Watching
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleStatusChange("watched")} className="cursor-pointer focus:bg-hairline focus:text-marquee-gold">
                      Watched
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleStatusChange("plan_to_watch")} className="cursor-pointer focus:bg-hairline focus:text-smoke">
                      Plan to watch
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleStatusChange("dropped")} className="cursor-pointer focus:bg-hairline focus:text-smoke">
                      Dropped
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {media.type === "tv" && (
                  <div className="flex items-center space-x-6 rounded-md border border-hairline bg-ink/50 px-4 py-2 backdrop-blur-md">
                    {/* Season Controls */}
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => {
                          const newSeason = Math.max(1, season - 1);
                          setSeason(newSeason);
                          if (existingItem) updateItem({ id: existingItem.id, season: newSeason });
                        }} 
                        className="text-smoke hover:text-bone transition-colors"
                      >
                        <Minus className="h-4 w-4" strokeWidth={2} />
                      </button>
                      <span className="font-mono text-sm font-bold tracking-widest text-steel w-8 text-center">
                        S{season}
                      </span>
                      <button 
                        onClick={() => {
                          const newSeason = season + 1;
                          setSeason(newSeason);
                          if (existingItem) updateItem({ id: existingItem.id, season: newSeason });
                        }} 
                        className="text-smoke hover:text-bone transition-colors"
                      >
                        <Plus className="h-4 w-4" strokeWidth={2} />
                      </button>
                    </div>

                    <div className="w-px h-5 bg-hairline" />

                    {/* Episode Controls */}
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => {
                          const newEp = Math.max(1, episode - 1);
                          setEpisode(newEp);
                          if (existingItem) updateItem({ id: existingItem.id, episode: newEp });
                        }} 
                        className="text-smoke hover:text-bone transition-colors"
                      >
                        <Minus className="h-4 w-4" strokeWidth={2} />
                      </button>
                      <span className="font-mono text-sm font-bold tracking-widest text-steel w-8 text-center">
                        E{episode}
                      </span>
                      <button 
                        onClick={() => {
                          const newEp = episode + 1;
                          setEpisode(newEp);
                          if (existingItem) updateItem({ id: existingItem.id, episode: newEp });
                        }} 
                        className="text-smoke hover:text-bone transition-colors"
                      >
                        <Plus className="h-4 w-4" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="container mx-auto mt-16 px-4 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-bold text-bone">Synopsis</h2>
            <p className="mt-4 text-lg leading-relaxed text-smoke">{media.synopsis}</p>
          </div>

          <div className="flex flex-col space-y-8 rounded-lg border border-hairline bg-ink p-6">
            {media.director && media.director !== "N/A" && (
              <>
                <div>
                  <h3 className="font-display text-sm font-bold tracking-wider text-smoke uppercase">Director</h3>
                  <p className="mt-1 text-bone">{media.director}</p>
                </div>
                <div className="h-px w-full bg-hairline" />
              </>
            )}
            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-smoke uppercase">Cast</h3>
              <div className="mt-3 flex flex-col space-y-2 text-bone">
                {media.cast.map((actor: string) => (
                  <span key={actor}>{actor}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}