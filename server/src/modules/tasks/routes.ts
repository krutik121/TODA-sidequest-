import { Router } from 'express';
import {
  createTaskHandler,
  deleteTaskHandler,
  getTaskHandler,
  listTasksHandler,
  toggleTaskHandler,
  updateTaskHandler,
} from './controller.js';

const router = Router();

router.get('/', listTasksHandler);
router.post('/', createTaskHandler);
router.get('/:id', getTaskHandler);
router.patch('/:id', updateTaskHandler);
router.patch('/:id/toggle', toggleTaskHandler);
router.delete('/:id', deleteTaskHandler);

export default router;
