// app/(app)/dashboard/page.tsx

'use client';

import { useProfile } from '@/hooks/useProfile';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { ContinueWatching } from '@/components/dashboard/ContinueWatching';
import { WatchlistGrid } from '@/components/dashboard/WatchlistGrid';
import { 
  useGetWatchlistQuery, 
  useGetWatchlistStatsQuery, 
  useUpdateWatchlistItemMutation 
} from '@/store/features/watchlist/watchlist.api';
import type { WatchStatus } from '@/store/features/watchlist/watchlist.types';

export default function DashboardPage() {
  const { profile, isLoading: isProfileLoading } = useProfile();
  const userName = profile?.name;
  const userUsername = profile?.username;

  // Data fetching
  const { data: stats, isLoading: isStatsLoading } = useGetWatchlistStatsQuery();
  const { data: watchlist = [], isLoading: isWatchlistLoading } = useGetWatchlistQuery();
  
  // Mutations
  const [updateItem] = useUpdateWatchlistItemMutation();

  // Derived data
  const currentlyWatching = watchlist.filter(item => item.status === 'watching');
  const mappedStats = {
    watching: stats?.watching || 0,
    completed: stats?.completed || 0,
    planned: stats?.planned || 0,
    dropped: stats?.dropped || 0,
    totalMovies: stats?.totalMovies || 0,
    totalTv: stats?.totalTv || 0,
  };

  // Handlers
  const handleStatusChange = (id: string, status: WatchStatus) => {
    updateItem({ id, status });
  };

  const handleEpisodeChange = (id: string, newEpisode: number) => {
    const item = watchlist.find(i => i.id === id);
    if (!item) return;

    let newStatus = item.status;
    const isMovie = item.mediaType === 'movie';
    const targetEpisodes = item.totalEpisodes || (isMovie ? 1 : null);

    if (targetEpisodes && newEpisode >= targetEpisodes) {
      newStatus = 'completed';
      newEpisode = targetEpisodes;
    }

    updateItem({ id, episode: newEpisode, season: item.season || 1, status: newStatus });
  };

  const handleSeasonChange = (id: string, newSeason: number) => {
    const item = watchlist.find(i => i.id === id);
    if (!item) return;
    
    updateItem({ id, episode: item.episode || 1, season: newSeason, status: item.status });
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      <DashboardHeader
        userName={userName}
        userUsername={userUsername}
        stats={mappedStats}
        isLoading={isStatsLoading || isProfileLoading}
      />

      {/* Only show Continue Watching if there are items */}
      {!isWatchlistLoading && currentlyWatching.length > 0 && (
        <ContinueWatching 
          items={currentlyWatching} 
          onEpisodeChange={handleEpisodeChange} 
          onSeasonChange={handleSeasonChange}
        />
      )}

      <WatchlistGrid 
        items={watchlist} 
        onStatusChange={handleStatusChange}
        isLoading={isWatchlistLoading}
      />
    </div>
  );
}