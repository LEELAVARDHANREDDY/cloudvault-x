import { Router } from 'express';
import { createShareLink, getSharedContent } from '../controllers/shareController';
import { authenticateJwt } from '../middleware/auth';

const router = Router();

router.post('/', authenticateJwt, createShareLink);
router.get('/:token', getSharedContent);

export default router;
