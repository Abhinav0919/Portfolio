import { Router } from 'express';
import { body } from 'express-validator';
import {
  listEducation,
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation,
} from '../controllers/educationController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const educationValidators = [
  body('degree').notEmpty().withMessage('Degree is required'),
  body('institution').notEmpty().withMessage('Institution is required'),
];

router.get('/', listEducation);
router.get('/:id', getEducation);
router.post('/', requireAuth, educationValidators, validate, createEducation);
router.put('/:id', requireAuth, updateEducation);
router.delete('/:id', requireAuth, deleteEducation);

export default router;
