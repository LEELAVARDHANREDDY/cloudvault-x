import { Router } from 'express';
import { getFolders, createFolder, renameFolder, deleteFolder } from '../controllers/folderController';
import { authenticateJwt } from '../middleware/auth';

const router = Router();

router.use(authenticateJwt);

router.get('/', getFolders);
router.post('/', createFolder);
router.patch('/:id/rename', renameFolder);
router.delete('/:id', deleteFolder);

export default router;
