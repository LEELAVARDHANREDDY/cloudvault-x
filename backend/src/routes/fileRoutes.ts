import { Router } from 'express';
import {
  getFiles,
  getPresignedUpload,
  createFileRecord,
  getDownloadUrl,
  toggleStar,
  moveToTrash,
  restoreFromTrash,
  deletePermanently
} from '../controllers/fileController';
import { authenticateJwt } from '../middleware/auth';

const router = Router();

router.use(authenticateJwt);

router.get('/', getFiles);
router.post('/presigned-upload', getPresignedUpload);
router.post('/record', createFileRecord);
router.get('/:id/download', getDownloadUrl);
router.patch('/:id/star', toggleStar);
router.patch('/:id/trash', moveToTrash);
router.patch('/:id/restore', restoreFromTrash);
router.delete('/:id', deletePermanently);

export default router;
