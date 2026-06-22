import { Router } from 'express';
import { requireAuth } from '../middlewares/authMiddleware';
import { getTrending, getRecommendations } from './dashboardController';

const router = Router();

router.use(requireAuth);

router.get('/trending', getTrending);
router.get('/recommendations', getRecommendations);

export default router;