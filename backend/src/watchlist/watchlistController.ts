import { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware";
import * as watchlistService from "./watchlistService";
import { CreateWatchlistItemDTO } from "../types";

export const addToList = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id; // Safely extracted by the auth middleware
    const itemData: CreateWatchlistItemDTO = req.body;

    const data = await watchlistService.addWatchlistItem(userId, itemData);

    res.status(201).json({ status: "success", data });
  } catch (error: any) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const getUserList = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    // Add the exclamation mark right after 'user'
    const userId = req.user!.id;

    const data = await watchlistService.getWatchlistByUser(userId);

    res.status(200).json({ status: "success", data });
  } catch (error: any) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const updateListItem = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const itemId = req.params.id as string;

    const updates = {
      status: req.body.status,
      rating: req.body.rating,
      notes: req.body.notes,
    };

    const data = await watchlistService.updateWatchlistItem(
      userId,
      itemId,
      updates,
    );

    res.status(200).json({ status: "success", data });
  } catch (error: any) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const deleteListItem = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const itemId = req.params.id as string; // Assert the type here

    await watchlistService.deleteWatchlistItem(userId, itemId);

    res.status(204).send(); // 204 No Content
  } catch (error: any) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const getStats = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const stats = await watchlistService.getWatchlistStats(userId);
    res.status(200).json({ status: "success", data: stats });
  } catch (error: any) {
    res.status(500).json({ status: "error", message: error.message });
  }
};
