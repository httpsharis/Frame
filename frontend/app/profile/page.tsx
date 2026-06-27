"use client";

import { User, Film, Tv, Clock, BarChart3, Settings } from "lucide-react";

// Mock User Data
const userProfile = {
  username: "CinematicUser",
  joined: "October 2023",
  stats: {
    totalWatched: 142,
    watching: 4,
    planToWatch: 28,
    dropped: 3,
    totalHours: "312h",
  }
};

// Mock Recent Activity
const recentActivity = [
  { id: 1, title: "Dune: Part Two", action: "Watched", type: "movie", date: "2 days ago" },
  { id: 2, title: "Shōgun", action: "Logged S1 E8", type: "series", date: "4 days ago" },
  { id: 3, title: "Severance", action: "Plan to watch", type: "series", date: "1 week ago" },
  { id: 4, title: "The Bear", action: "Logged S2 E1", type: "series", date: "1 week ago" },
];

export default function ProfilePage() {
  return (
    <main className="flex min-h-screen flex-col bg-ink pt-12 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Profile Header */}
        <div className="flex flex-col items-start justify-between space-y-4 border-b border-hairline pb-8 md:flex-row md:items-center md:space-y-0">
          <div className="flex items-center space-x-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-hairline bg-charcoal">
              <User className="h-10 w-10 text-smoke" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold tracking-wide text-bone md:text-4xl">
                {userProfile.username}
              </h1>
              <p className="mt-1 font-mono text-sm text-smoke">Joined {userProfile.joined}</p>
            </div>
          </div>
          <button className="flex items-center space-x-2 rounded-md border border-hairline bg-transparent px-4 py-2 text-sm font-medium text-bone transition-colors hover:bg-charcoal">
            <Settings className="h-4 w-4" strokeWidth={1.5} />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="mt-12">
          <h2 className="mb-6 flex items-center space-x-2 font-display text-xl font-bold text-bone">
            <BarChart3 className="h-5 w-5 text-marquee-gold" strokeWidth={2} />
            <span>Lifetime Stats</span>
          </h2>
          
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            
            <div className="flex flex-col rounded-lg border border-hairline bg-charcoal p-6">
              <span className="text-sm font-medium tracking-wider text-smoke uppercase">Total Watched</span>
              <span className="mt-2 font-display text-4xl font-bold text-bone">{userProfile.stats.totalWatched}</span>
            </div>

            <div className="flex flex-col rounded-lg border border-hairline bg-charcoal p-6">
              <span className="text-sm font-medium tracking-wider text-smoke uppercase">Watching</span>
              <span className="mt-2 font-display text-4xl font-bold text-steel">{userProfile.stats.watching}</span>
            </div>

            <div className="flex flex-col rounded-lg border border-hairline bg-charcoal p-6">
              <span className="text-sm font-medium tracking-wider text-smoke uppercase">Plan to Watch</span>
              <span className="mt-2 font-display text-4xl font-bold text-bone">{userProfile.stats.planToWatch}</span>
            </div>

            <div className="flex flex-col rounded-lg border border-hairline bg-charcoal p-6">
              <span className="text-sm font-medium tracking-wider text-smoke uppercase">Time Logged</span>
              <div className="mt-2 flex items-center space-x-2">
                <Clock className="h-6 w-6 text-marquee-gold" strokeWidth={2} />
                <span className="font-display text-4xl font-bold text-marquee-gold">{userProfile.stats.totalHours}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="mt-16">
          <h2 className="mb-6 font-display text-xl font-bold text-bone">Recent Activity</h2>
          <div className="flex flex-col rounded-lg border border-hairline bg-ink">
            {recentActivity.map((activity, index) => (
              <div 
                key={activity.id} 
                className={`flex items-center justify-between p-4 transition-colors hover:bg-charcoal ${
                  index !== recentActivity.length - 1 ? 'border-b border-hairline' : ''
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-charcoal">
                    {activity.type === "movie" ? (
                      <Film className="h-5 w-5 text-smoke" strokeWidth={1.5} />
                    ) : (
                      <Tv className="h-5 w-5 text-smoke" strokeWidth={1.5} />
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-bone">{activity.title}</span>
                    <span className="font-mono text-xs text-smoke mt-0.5">{activity.action}</span>
                  </div>
                </div>
                <span className="font-mono text-sm text-smoke">{activity.date}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}