import { Router } from 'express';
import { WorkTypeController } from '../controllers/WorkTypeController';

const router = Router();

router.get('/', WorkTypeController.getAll);
router.get('/:id', WorkTypeController.getById);

export default router;