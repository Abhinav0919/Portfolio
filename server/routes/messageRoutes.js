import { Router } from 'express';
import { body } from 'express-validator';
import rateLimit from 'express-rate-limit';
import {
  createMessage,
  listMessages,
  markMessageRead,
  deleteMessage,
} from '../controllers/messageController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

// Stricter limit on the public contact endpoint to deter spam/abuse.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages sent. Please try again later.' },
});

const messageValidators = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Enter a valid email'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('message').notEmpty().withMessage('Message is required'),
];

router.post('/', contactLimiter, messageValidators, validate, createMessage);
router.get('/', requireAuth, listMessages);
router.patch('/:id/read', requireAuth, markMessageRead);
router.delete('/:id', requireAuth, deleteMessage);

export default router;
