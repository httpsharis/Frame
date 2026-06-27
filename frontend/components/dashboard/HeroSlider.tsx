"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Plus, Minus, ChevronDown } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";

// shadcn/ui Dropdown
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { WatchlistItem } from "@/src/store/api/watchListApi";

export interface HeroSliderProps {
  items: WatchlistItem[];
}

export function HeroSlider({ items }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance the slider every 8 seconds
  useEffect(() => {
    if (!items || items.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [items]);

  if (!items || items.length === 0) {
    return null; // Return nothing if there are no items
  }

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % items.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);

  const activeItem = items[currentIndex];

  return (
    <div className="relative h-[75vh] min-h-[550px] w-full overflow-hidden bg-ink">
      
      {/* 1. Blurred Background Poster */}
      <div className="absolute inset-0 z-0">
        <Image
          key={`bg-${activeItem.id}`}
          src={activeItem.poster_url || "/placeholder-poster.png"}
          alt="Background"
          fill
          className="object-cover opacity-30 blur-3xl transition-opacity duration-1000"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
      </div>

      {/* 2. Main Content Container */}
      <div className="container relative z-10 mx-auto flex h-full items-center px-4 md:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-12 pb-12 md:grid-cols-2">
          
          {/* Left Column: Details & Inline Actions */}
          <div className="flex flex-col space-y-6">
            
            {/* Top Badges */}
            <div className="flex items-center space-x-4">
              <StatusBadge status={activeItem.status as any} />
            </div>

            {/* Title & Synopsis */}
            <div>
              <h1 className="font-display text-4xl font-bold tracking-wide text-bone md:text-5xl lg:text-6xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                {activeItem.title}
              </h1>
              {activeItem.genre && (
                 <p className="mt-4 max-w-lg text-lg text-smoke animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                   {activeItem.genre}
                 </p>
              )}
            </div>

            {/* INLINE QUICK ACTIONS (The Tracker) */}
            <div className="flex items-center space-x-4 pt-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              
              {/* Status Indicator */}
              <div className="flex items-center space-x-2 rounded-md bg-bone px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white outline-none">
                <span className="capitalize">{activeItem.status.replace("_", " ")}</span>
              </div>

              {/* TV Episode Quick Tracker */}
              {activeItem.media_type === "series" && activeItem.season && activeItem.episode && (
                <div className="flex items-center space-x-4 rounded-md border border-hairline bg-ink/50 px-3 py-1.5 backdrop-blur-md">
                  {/* JetBrains Mono enforcing the tracking style */}
                  <span className="font-mono text-sm font-bold tracking-widest text-steel">
                    S{activeItem.season} E{activeItem.episode}
                  </span>
                </div>
              )}

            </div>
          </div>

          {/* Right Column: Crisp Poster */}
          <div className="hidden justify-end md:flex">
            <div className="group relative aspect-[2/3] w-72 overflow-hidden rounded-md border border-hairline bg-charcoal shadow-2xl animate-in fade-in zoom-in-95 duration-700">
              <Image
                key={`poster-${activeItem.id}`}
                src={activeItem.poster_url || "/placeholder-poster.png"}
                alt={activeItem.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 z-10 pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-marquee-gold" />
                <div className="absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-marquee-gold" />
                <div className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-marquee-gold" />
                <div className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-marquee-gold" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. Slider Controls (Positioned cleanly UNDER the text on the left) */}
      <div className="absolute bottom-8 left-4 z-20 flex items-center space-x-6 rounded-full border border-hairline bg-ink/50 px-4 py-2 backdrop-blur-md md:left-8">
        
        {/* Pagination Bullets */}
        <div className="flex space-x-2">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "bg-marquee-gold w-6" : "bg-smoke/50 hover:bg-smoke"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="h-4 w-px bg-hairline" />

        {/* Navigation Arrows */}
        <div className="flex space-x-1">
          <button 
            onClick={prevSlide}
            className="flex h-8 w-8 items-center justify-center rounded-full text-smoke transition-colors hover:bg-charcoal hover:text-bone"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={nextSlide}
            className="flex h-8 w-8 items-center justify-center rounded-full text-smoke transition-colors hover:bg-charcoal hover:text-bone"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

      </div>

    </div>
  );
}