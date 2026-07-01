import { Request, Response } from 'express';
import { getMediaDetails, searchMedia } from './omdbService';

export const search = async (req: Request, res: Response): Promise<void> => {
  try {
    // 1. Safely extract and force to a single string. 
    const rawQuery = req.query.q;
    const query = Array.isArray(rawQuery) ? String(rawQuery[0]) : String(rawQuery || 'Batman');
    
    const rawPage = req.query.page;
    const page = parseInt(Array.isArray(rawPage) ? String(rawPage[0]) : String(rawPage || '1')) || 1;

    const data = await searchMedia(query, page);

    if (data.Response === 'False') {
      res.status(404).json({ status: 'error', message: data.Error });
      return;
    }

    res.status(200).json({
      status: 'success',
      data: data.Search,
      totalResults: data.totalResults,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: 'Unable to retrieve OMDB data at this time.' });
  }
};

export const getDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    // 2. req.params are strictly strings, but we cast it just to be perfectly safe for TypeScript
    const id = String(req.params.id || '');

    if (!id || id === 'undefined') {
      res.status(400).json({ status: 'error', message: 'ID parameter is required.' });
      return;
    }

    const data = await getMediaDetails(id);

    if (data.Response === 'False') {
      res.status(404).json({ status: 'error', message: data.Error || 'Title not found.' });
      return;
    }

    res.status(200).json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};