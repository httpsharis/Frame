"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Tv, Film } from "lucide-react";
// Import your StatusBadge if you have it separated, or remove if unused here
// import { StatusBadge } from "@/components/shared/StatusBadge"; 

export interface MediaCardProps {
  id: string;
  title: string;
  type: "movie" | "tv" | "series";
  imageUrl: string;
  status?: "plan_to_watch" | "watching" | "watched" | "dropped";
  episodeLabel?: string;
  seasonProgress?: number;
}

export function MediaCard({
  id,
  title,
  type,
  imageUrl,
  status,
  episodeLabel,
  seasonProgress,
}: MediaCardProps) {
  // 1. Initialize state with the provided image, or our placeholder if it's explicitly broken
  const [imgSrc, setImgSrc] = useState(
    imageUrl === "N/A" || !imageUrl ? "/placeholder-poster.png" : imageUrl
  );

  return (
    <Link 
      href={`/title/${id}`}
      className="group flex w-48 flex-col space-y-3 outline-none"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md border border-hairline bg-charcoal transition-colors group-hover:border-marquee-gold">
        <Image
          src={imgSrc}
          alt={title}
          fill
          // 2. The Fix for the Console Warnings: Explicitly define responsive sizes
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          // 3. The Fix for the 404 Errors: Swap to placeholder instantly if the URL is dead
          onError={() => setImgSrc("/placeholder-poster.png")}
        />
        
        {/* Frame Viewfinder on Hover */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-marquee-gold" />
          <div className="absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-marquee-gold" />
          <div className="absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-marquee-gold" />
          <div className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-marquee-gold" />
        </div>
      </div>

      <div className="flex flex-col space-y-1">
        <h3 className="font-display text-base font-bold leading-tight text-bone line-clamp-1 group-focus:text-marquee-gold">
          {title}
        </h3>
        
        <div className="flex items-center space-x-2 text-xs font-medium text-smoke">
          {type === "movie" ? (
            <Film className="h-3 w-3" />
          ) : (
            <Tv className="h-3 w-3" />
          )}
          <span className="capitalize">{type === 'series' ? 'tv' : type}</span>
        </div>
      </div>
    </Link>
  );
}