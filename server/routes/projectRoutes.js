import { Router } from 'express';
import { body } from 'express-validator';
import {
  listProjects,
  getProject,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const projectValidators = [
  body('title').notEmpty().withMessage('Title is required'),
  body('slug').notEmpty().withMessage('Slug is required'),
  body('shortDescription').notEmpty().withMessage('Short description is required'),
  body('fullDescription').notEmpty().withMessage('Full description is required'),
];

router.get('/', listProjects);
router.get('/slug/:slug', getProjectBySlug);
router.get('/:id', getProject);
router.post('/', requireAuth, projectValidators, validate, createProject);
router.put('/:id', requireAuth, updateProject);
router.delete('/:id', requireAuth, deleteProject);

export default router;
