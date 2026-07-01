"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Film, Tv, Plus, Check, Loader2, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatusBadge } from "./StatusBadge";
import type {
  WatchStatus,
  MediaType,
} from "@/store/features/watchlist/watchlist.types";

import {
  useAddToWatchlistMutation,
  useUpdateWatchlistItemMutation,
} from "@/store/features/watchlist/watchlist.api";

export interface MediaCardProps {
  id: string; // Unified OMDB ID (e.g., tt1234567)
  title: string;
  type: MediaType;
  imageUrl: string; // Maps to 'poster' in the DB payload
  currentStatus?: WatchStatus;
}

const STATUS_OPTIONS: { value: WatchStatus; label: string }[] = [
  { value: "plan_to_watch", label: "Plan to Watch" },
  { value: "watching", label: "Watching" },
  { value: "completed", label: "Completed" },
  { value: "dropped", label: "Dropped" },
];

export function MediaCard({
  id,
  title,
  type,
  imageUrl,
  currentStatus,
}: MediaCardProps) {
  const [imgSrc, setImgSrc] = useState(
    !imageUrl || imageUrl === "N/A" ? "/placeholder-poster.png" : imageUrl,
  );

  const [addToList, { isLoading: isAdding }] = useAddToWatchlistMutation();
  const [updateList, { isLoading: isUpdating }] =
    useUpdateWatchlistItemMutation();

  const isLoading = isAdding || isUpdating;

  const handleStatusSelect = async (status: WatchStatus) => {
    try {
      if (currentStatus) {
        // EXACT MATCH: Update payload
        await updateList({ id, status }).unwrap();
      } else {
        // EXACT MATCH: AddWatchlistPayload
        await addToList({
          id: id,
          title: title,
          type: type,
          poster: imageUrl,
          status: status,
        }).unwrap();
      }
    } catch (err: unknown) {
      // Deep stringify reveals the RTK Query error payload instead of {}
      console.error(
        "Failed to modify watchlist Details:",
        JSON.stringify(err, null, 2),
      );
    }
  };

  const preventClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="group relative flex w-full flex-col gap-3">
      {/* Route to the detail page using OMDB ID */}
      <Link href={`/title/${id}`} className="block w-full">
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-zinc-900/50 ring-1 ring-white/[0.08] transition-all duration-500 ease-out hover:ring-white/[0.2] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.1)]">
          <Image
            src={imgSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={() => setImgSrc("/placeholder-poster.png")}
          />

          {currentStatus && (
            <div className="absolute right-2 top-2 z-10">
              <div className="rounded-md bg-zinc-950/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-300 backdrop-blur-md ring-1 ring-white/[0.1]">
                <StatusBadge status={currentStatus} />
              </div>
            </div>
          )}

          <div className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/40 to-transparent p-3 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
            <div
              onClick={preventClick}
              className="flex w-full overflow-hidden rounded-lg ring-1 ring-white/[0.1] shadow-lg"
            >
              <button
                disabled={isLoading}
                onClick={() =>
                  handleStatusSelect(currentStatus || "plan_to_watch")
                }
                className={`flex flex-1 items-center justify-center gap-2 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all disabled:opacity-50 ${
                  currentStatus
                    ? "bg-emerald-600/90 hover:bg-emerald-500"
                    : "bg-indigo-600/90 hover:bg-indigo-500"
                }`}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : currentStatus ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{currentStatus.replace("_", " ")}</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Plan to Watch</span>
                  </>
                )}
              </button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    disabled={isLoading}
                    className={`flex items-center justify-center px-2 text-white backdrop-blur-md transition-all disabled:opacity-50 border-l border-white/20 ${
                      currentStatus
                        ? "bg-emerald-700/90 hover:bg-emerald-600"
                        : "bg-indigo-700/90 hover:bg-indigo-600"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  side="top"
                  sideOffset={8}
                  className="w-48 border-white/[0.1] bg-zinc-950/95 backdrop-blur-xl"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <DropdownMenuItem
                      key={option.value}
                      onClick={() => handleStatusSelect(option.value)}
                      className={`cursor-pointer transition-colors focus:bg-white/[0.08] ${
                        currentStatus === option.value
                          ? "bg-white/[0.05] font-medium text-white"
                          : "text-zinc-400"
                      }`}
                    >
                      {option.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </Link>

      <div className="flex flex-col px-1">
        <h3
          className="line-clamp-1 text-sm font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white"
          title={title}
        >
          {title}
        </h3>
        <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
          {type === "movie" ? (
            <Film className="h-3 w-3" />
          ) : (
            <Tv className="h-3 w-3" />
          )}
          <span className="uppercase tracking-wider">{type}</span>
        </div>
      </div>
    </div>
  );
}
