import { Request, Response } from 'express';
import { getMediaDetails, searchMedia } from './omdbService';
import { getQueryString } from '../utils/query'; // adjust path

export const search = async (req: Request, res: Response): Promise<void> => {
  try {
    const query = getQueryString(req.query.q, 'Batman');
    const page = parseInt(getQueryString(req.query.page, '1')) || 1;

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
    const id = getQueryString(req.params.id);
    const data = await getMediaDetails(id);
    res.status(200).json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};