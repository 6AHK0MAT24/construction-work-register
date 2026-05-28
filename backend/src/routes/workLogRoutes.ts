import { Router } from 'express';
import { WorkLogController } from '../controllers/WorkLogController';

const router = Router();

router.get('/', WorkLogController.getAll);
router.get('/:id', WorkLogController.getById);
router.post('/', WorkLogController.create);
router.put('/:id', WorkLogController.update);
router.delete('/:id', WorkLogController.delete);

export default router;