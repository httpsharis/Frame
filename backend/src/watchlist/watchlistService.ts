import { supabase } from "../config/supabase";
import { WatchlistItem, CreateWatchlistItemDTO } from "../types";

export const addWatchlistItem = async (
  userId: string,
  itemData: CreateWatchlistItemDTO,
) => {
  const { data, error } = await supabase
    .from("watchlist")
    .insert([
      {
        user_id: userId,
        media_id: itemData.mediaId,
        title: itemData.title,
        media_type: itemData.mediaType,
        poster_url: itemData.posterUrl,
        status: itemData.status,
        genre: itemData.genre ?? null,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getWatchlistByUser = async (userId: string) => {
  const { data, error } = await supabase
    .from("watchlist")
    .select("*")
    .eq("user_id", userId);

  if (error) throw error;
  return data;
};

export const updateWatchlistItem = async (
  userId: string,
  itemId: string,
  updates: Partial<WatchlistItem>,
) => {
  const { data, error } = await supabase
    .from("watchlist")
    .update(updates)
    .eq("id", itemId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteWatchlistItem = async (userId: string, itemId: string) => {
  const { error } = await supabase
    .from("watchlist")
    .delete()
    .eq("id", itemId)
    .eq("user_id", userId);

  if (error) throw error;
  return true;
};

export const getWatchlistStats = async (userId: string) => {
  const { data, error } = await supabase
    .from("watchlist")
    .select("status, media_type")
    .eq("user_id", userId);

  if (error) throw error;

  // Reduce the data to get counts
  const stats = data.reduce(
    (
      acc: Record<"byStatus" | "byMediaType", Record<string, number>>,
      item: any,
    ) => {
      acc.byStatus[item.status] = (acc.byStatus[item.status] || 0) + 1;
      acc.byMediaType[item.media_type] =
        (acc.byMediaType[item.media_type] || 0) + 1;
      return acc;
    },
    { byStatus: {}, byMediaType: {} },
  );

  return stats;
};
