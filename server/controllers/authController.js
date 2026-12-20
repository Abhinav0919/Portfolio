import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import { ok } from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

function signToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

const sha256 = (value) => crypto.createHash('sha256').update(String(value)).digest();

// The main admin (ADMIN_EMAIL) signs in with ADMIN_PASSWORD from the
// environment, so changing it there and redeploying changes the login and
// retires the old password. Any other user is checked against the database.
function passwordMatches(user, password) {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (ADMIN_EMAIL && ADMIN_PASSWORD && user.email === ADMIN_EMAIL.trim().toLowerCase()) {
    return crypto.timingSafeEqual(sha256(password), sha256(ADMIN_PASSWORD));
  }
  return user.comparePassword(password);
}

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const match = await passwordMatches(user, password);
  if (!match) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const token = signToken(user);

  ok(res, {
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

// GET /api/auth/me
export const me = asyncHandler(async (req, res) => {
  ok(res, {
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  });
});
