import { Router } from 'express';
import { getAnalyticsData } from '../controllers/analyticsController';
import { authenticateJwt } from '../middleware/auth';

const router = Router();

router.use(authenticateJwt);

router.get('/', getAnalyticsData);

export default router;
