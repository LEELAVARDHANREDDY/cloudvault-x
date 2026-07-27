import { Router } from 'express';
import { getUsers, updateUserRoleAndQuota, getAuditLogs, getSystemHealth } from '../controllers/adminController';
import { authenticateJwt } from '../middleware/auth';
import { requireRole } from '../middleware/rbac';

const router = Router();

router.use(authenticateJwt);
router.use(requireRole(['admin', 'super_admin']));

router.get('/users', getUsers);
router.patch('/users/:userId', updateUserRoleAndQuota);
router.get('/audit-logs', getAuditLogs);
router.get('/health', getSystemHealth);

export default router;
