import Message from '../models/Message.js';
import ApiError from '../utils/ApiError.js';
import { ok } from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendContactNotification } from '../utils/sendEmail.js';

// POST /api/messages — public, from the Contact form
export const createMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    throw new ApiError(400, 'Name, email, subject, and message are all required');
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw new ApiError(400, 'Enter a valid email address');
  }

  const doc = await Message.create({ name, email, subject, message });

  // Email notification is best-effort: the message is already saved above,
  // so a Resend outage or missing config should never fail the request.
  try {
    await sendContactNotification({ name, email, subject, message });
  } catch (err) {
    console.error('Resend notification failed:', err.message);
  }

  ok(res, doc, 201);
});

// GET /api/messages — admin only
export const listMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  ok(res, messages);
});

// PATCH /api/messages/:id/read — admin only, marks as read/unread
export const markMessageRead = asyncHandler(async (req, res) => {
  const message = await Message.findByIdAndUpdate(
    req.params.id,
    { read: req.body.read ?? true },
    { new: true }
  );
  if (!message) throw new ApiError(404, 'Message not found');
  ok(res, message);
});

// DELETE /api/messages/:id — admin only
export const deleteMessage = asyncHandler(async (req, res) => {
  const message = await Message.findByIdAndDelete(req.params.id);
  if (!message) throw new ApiError(404, 'Message not found');
  ok(res, { deleted: true });
});
