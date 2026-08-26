import { Router } from 'express';
import { body } from 'express-validator';
import {
  listSkills,
  getSkill,
  createSkill,
  updateSkill,
  deleteSkill,
} from '../controllers/skillController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const skillValidators = [
  body('category').notEmpty().withMessage('Category is required'),
  body('name').notEmpty().withMessage('Name is required'),
];

router.get('/', listSkills);
router.get('/:id', getSkill);
router.post('/', requireAuth, skillValidators, validate, createSkill);
router.put('/:id', requireAuth, updateSkill);
router.delete('/:id', requireAuth, deleteSkill);

export default router;
