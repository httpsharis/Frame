// app/search/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { Search as SearchIcon, Loader2, X } from 'lucide-react';
import { MediaCard } from '@/components/shared/MediaCard';
import { useSearchMediaQuery } from '@/store/features/omdb';
import type { MediaSearchResult } from '@/store/features/omdb';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const { data: results = [], isFetching, isError } = useSearchMediaQuery({ query: debouncedQuery, page: 1 }, {
    skip: debouncedQuery.length < 2, 
  });

  // Debounce logic
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);
    return () => clearTimeout(handler);
  }, [query]);

  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
  };


  return (
    <main className="flex min-h-screen flex-col bg-ink pt-12 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Search Input */}
        <div className="mx-auto max-w-3xl">
          <div className="group relative flex items-center border-b border-hairline pb-3 transition-colors focus-within:border-steel">
            <SearchIcon className="absolute left-0 h-6 w-6 text-smoke transition-colors group-focus-within:text-steel" strokeWidth={1.5} />
            
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies or TV shows..."
              className="w-full bg-transparent pl-10 pr-12 text-xl font-medium tracking-wide text-bone placeholder:text-smoke focus:outline-none md:text-2xl"
              autoFocus
            />

            <div className="absolute right-0 flex items-center">
              {isFetching ? (
                <Loader2 className="h-5 w-5 animate-spin text-steel" strokeWidth={1.5} />
              ) : query.length > 0 ? (
                <button 
                  onClick={handleClear} 
                  className="rounded-full p-1 text-smoke transition-colors hover:bg-hairline hover:text-bone"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Results / Empty States */}
        <div className="mt-16">
          {isError ? (
            <div className="flex flex-col items-center pt-20 text-red-500">
              <p className="text-sm">Failed to fetch results. Please try again later.</p>
            </div>
          ) : query.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-20 text-center animate-in fade-in duration-700">
              <h2 className="font-display text-2xl font-bold tracking-wide text-smoke">
                What are we watching?
              </h2>
            </div>
          ) : results.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {results.map((media: MediaSearchResult) => (
                <div key={media.id} className="flex justify-center animate-in fade-in zoom-in-95 duration-500">
                  <MediaCard 
                    id={media.id}
                    title={media.title}
                    type={media.type}
                    imageUrl={media.imageUrl}
                  />
                </div>
              ))}
            </div>
          ) : debouncedQuery.length > 1 && !isFetching ? (
            <div className="flex flex-col items-center justify-center pt-20 text-center animate-in fade-in duration-500">
              <h2 className="font-display text-xl font-bold text-smoke">
                No titles found for &quot;{query}&quot;
              </h2>
            </div>
          ) : null}
        </div>

      </div>
    </main>
  );
}