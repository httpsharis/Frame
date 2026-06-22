import { Request, Response, NextFunction } from 'express';
import { supabase } from '../config/supabase';
import { User } from '../types'; // Import your strict type

// We attach the strict User type instead of 'any'
export interface AuthRequest extends Request {
  user?: User; 
}

export const requireAuth = async (
  req: AuthRequest, 
  res: Response, 
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ status: 'error', message: 'Missing token' });
      return;
    }

    const token = authHeader.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      res.status(401).json({ status: 'error', message: 'Invalid token' });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Server error' });
  }
};