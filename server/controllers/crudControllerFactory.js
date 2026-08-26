import ApiError from '../utils/ApiError.js';
import { ok } from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

// Creates a standard set of REST handlers (list, getOne, create, update, remove)
// for a given Mongoose model. Keeps Project/Skill/Education/Certification
// controllers thin and consistent instead of duplicating CRUD boilerplate.
export default function createCrudController(Model, { defaultSort = { order: 1, createdAt: 1 } } = {}) {
  const list = asyncHandler(async (req, res) => {
    const items = await Model.find().sort(defaultSort);
    ok(res, items);
  });

  const getOne = asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) throw new ApiError(404, `${Model.modelName} not found`);
    ok(res, item);
  });

  const create = asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);
    ok(res, item, 201);
  });

  const update = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) throw new ApiError(404, `${Model.modelName} not found`);
    ok(res, item);
  });

  const remove = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) throw new ApiError(404, `${Model.modelName} not found`);
    ok(res, { deleted: true });
  });

  return { list, getOne, create, update, remove };
}
