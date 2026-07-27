import { Router } from 'express';
import { register, login, getCurrentUser, refreshToken } from '../controllers/authController';
import { authenticateJwt } from '../middleware/auth';
import { authLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.get('/me', authenticateJwt, getCurrentUser);
router.post('/refresh-token', refreshToken);

export default router;
