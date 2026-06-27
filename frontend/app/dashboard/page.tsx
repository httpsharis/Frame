"use client";

import { HeroSlider } from "@/components/dashboard/HeroSlider";
import { MediaCard } from "@/components/cards/MediaCard";
import { useGetTrendingQuery } from "@/src/store/api/dashboardApi";
import { useGetWatchlistQuery } from "@/src/store/api/watchListApi";
import { Loader2, Plus } from "lucide-react";

export default function DashboardPage() {
  const { data: trendingMedia = [], isLoading, isError } = useGetTrendingQuery();
  const { data: watchlistData = [], isLoading: isWatchlistLoading } = useGetWatchlistQuery();

  // Get top 3 items from the tracker
  const recentTrackerItems = watchlistData.slice(0, 3);

  return (
    <main className="flex min-h-screen flex-col bg-ink pb-20">
      
      {/* Cinematic Hero Slider powered by Tracker Data */}
      <HeroSlider items={recentTrackerItems} />



      {/* Trending Rail */}
      <section className="flex flex-col pt-10">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="font-display text-2xl font-bold text-bone">Trending this week</h2>
        </div>
        
        {isLoading ? (
          <div className="mt-12 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-steel" />
          </div>
        ) : isError ? (
          <div className="mt-12 text-center text-red-500">
            Failed to load trending media. Please try again.
          </div>
        ) : trendingMedia.length === 0 ? (
          <div className="mt-12 text-center text-smoke">
            No trending media found.
          </div>
        ) : (
          <div className="mt-6 flex w-full snap-x snap-mandatory overflow-x-auto pb-8 scrollbar-hide">
            <div className="container mx-auto flex space-x-6 px-4 md:px-8">
              {trendingMedia.map((media) => (
                <div key={media.media_id} className="snap-start">
                  <MediaCard 
                    id={media.media_id}
                    title={media.title}
                    type={media.media_type === "series" ? "tv" : media.media_type as any}
                    imageUrl={media.poster_url}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

    </main>
  );
}