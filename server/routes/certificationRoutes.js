import { Router } from 'express';
import { body } from 'express-validator';
import {
  listCertifications,
  getCertification,
  createCertification,
  updateCertification,
  deleteCertification,
} from '../controllers/certificationController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const certValidators = [
  body('title').notEmpty().withMessage('Title is required'),
  body('issuer').notEmpty().withMessage('Issuer is required'),
];

router.get('/', listCertifications);
router.get('/:id', getCertification);
router.post('/', requireAuth, certValidators, validate, createCertification);
router.put('/:id', requireAuth, updateCertification);
router.delete('/:id', requireAuth, deleteCertification);

export default router;
