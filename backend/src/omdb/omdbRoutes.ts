import { Router } from 'express';
import { getDetails, search } from './omdbController';

const router = Router();

// Route: GET /api/omdb/search?q=movie_title
router.get('/search', search);
router.get('/details/:id', getDetails);

export default router;