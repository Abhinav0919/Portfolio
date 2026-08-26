import { validationResult } from 'express-validator';
import ApiError from '../utils/ApiError.js';

// Run after an array of express-validator checks; throws a 400 with the
// first validation error message if any check failed.
export function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, errors.array()[0].msg);
  }
  next();
}
