import { Router } from 'express';
import { requireAuth } from '../middlewares/authMiddleware';
import { 
  addToList, 
  getUserList, 
  updateListItem, 
  deleteListItem, 
  getStats
} from './watchlistController';

const router = Router();

// Apply auth middleware to protect ALL routes below this line
router.use(requireAuth);

router.post('/', addToList);
router.get('/', getUserList);
router.patch('/:id', updateListItem);
router.delete('/:id', deleteListItem);
router.get('/stats', getStats); // Place this ABOVE the :id routes

export default router;