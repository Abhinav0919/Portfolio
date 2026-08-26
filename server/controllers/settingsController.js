import Settings from '../models/Settings.js';
import { ok } from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

// Ensures exactly one Settings document exists and returns it.
async function getSingleton() {
  let settings = await Settings.findOne();
  if (!settings) {
    settings = await Settings.create({});
  }
  return settings;
}

// GET /api/settings — public
export const getSettings = asyncHandler(async (req, res) => {
  const settings = await getSingleton();
  ok(res, settings);
});

// PUT /api/settings — admin only
export const updateSettings = asyncHandler(async (req, res) => {
  const settings = await getSingleton();
  Object.assign(settings, req.body);
  await settings.save();
  ok(res, settings);
});
