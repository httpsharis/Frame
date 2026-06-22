import { Response } from 'express';
import { AuthRequest } from '../middlewares/authMiddleware';
import * as dashboardService from './dashboardService';

export const getTrending = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const data = await dashboardService.getTrendingItems(10);
    res.status(200).json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const getRecommendations = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const data = await dashboardService.getRecommendations(userId, 10);
    res.status(200).json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};