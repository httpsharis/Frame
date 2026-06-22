import axios from 'axios';
import dotenv from 'dotenv';
import { OmdbSearchResponse } from '../types'; // Import from the barrel file

dotenv.config();

const omdbApiKey = process.env.OMDB_API_KEY;

if (!omdbApiKey) {
  console.warn('Missing OMDB_API_KEY in environment variables.');
}

const omdbClient = axios.create({
  baseURL: 'https://www.omdbapi.com/',
  params: {
    apikey: omdbApiKey,
  },
});

// Explicitly type the return Promise so the controller knows what it is getting
export const searchMedia = async (query: string, page: number): Promise<OmdbSearchResponse> => {
  try {
    const response = await omdbClient.get<OmdbSearchResponse>('/', {
      params: {
        s: query,
        page: page,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch data from OMDB');
  }
};

export const getMediaDetails = async (imdbId: string) => {
  try {
    const response = await omdbClient.get('/', {
      params: { i: imdbId, plot: 'full' },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch details from OMDB');
  }
};

