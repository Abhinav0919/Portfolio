import Project from '../models/Project.js';
import createCrudController from './crudControllerFactory.js';
import { ok } from '../utils/apiResponse.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

const crud = createCrudController(Project, { defaultSort: { featured: -1, order: 1 } });

export const listProjects = crud.list;
export const getProject = crud.getOne;
export const createProject = crud.create;
export const updateProject = crud.update;
export const deleteProject = crud.remove;

// GET /api/projects/slug/:slug — used by the public Project Details page
export const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug });
  if (!project) throw new ApiError(404, 'Project not found');
  ok(res, project);
});
