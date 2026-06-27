"use client";

import { useState, useEffect } from "react";
import { Search as SearchIcon, Loader2, X } from "lucide-react";
import { MediaCard } from "@/components/cards/MediaCard";
import { useSearchMediaQuery } from "@/src/store/api/omdbApi"; // The hook we just generated

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // RTK Query handles all the caching, loading, and fetching for us!
  // 'skip' ensures we don't hammer the API if the query is less than 2 characters
  const { data: results = [], isFetching, isError } = useSearchMediaQuery(debouncedQuery, {
    skip: debouncedQuery.length < 2, 
  });

  // Keep the flawless UI debounce logic
  useEffect(() => {
    const handler = setTimeout(() => {
      if (query.length >= 2) {
        setDebouncedQuery(query);
      }
    }, 500);
    return () => clearTimeout(handler);
  }, [query]);

  const handleInputChange = (val: string) => {
    setQuery(val);
    if (val.length < 2) setDebouncedQuery(""); 
  };

  const handleClear = () => {
    setQuery("");
    setDebouncedQuery("");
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
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Search movies or TV shows..."
              className="w-full bg-transparent pl-10 pr-12 text-xl font-medium tracking-wide text-bone placeholder:text-smoke focus:outline-none md:text-2xl"
              autoFocus
            />

            <div className="absolute right-0 flex items-center">
              {isFetching ? (
                <Loader2 className="h-5 w-5 animate-spin text-steel" strokeWidth={1.5} />
              ) : query.length > 0 ? (
                <button onClick={handleClear} className="rounded-full p-1 text-smoke transition-colors hover:bg-hairline hover:text-bone">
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
              Backend Error. Ensure your Express server is running and CORS is enabled.
            </div>
          ) : query.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-20 text-center animate-in fade-in duration-700">
              <h2 className="font-display text-2xl font-bold tracking-wide text-smoke">What are we watching?</h2>
            </div>
          ) : results.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {results.map((media: any) => (
                <div key={media.id} className="flex justify-center animate-in fade-in zoom-in-95 duration-500">
                  <MediaCard {...media} />
                </div>
              ))}
            </div>
          ) : debouncedQuery.length > 1 && !isFetching ? (
            <div className="flex flex-col items-center justify-center pt-20 text-center animate-in fade-in duration-500">
              <h2 className="font-display text-xl font-bold text-smoke">No titles found for &quot;{query}&quot;</h2>
            </div>
          ) : null}
        </div>

      </div>
    </main>
  );
}