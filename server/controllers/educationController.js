import Education from '../models/Education.js';
import createCrudController from './crudControllerFactory.js';

const crud = createCrudController(Education, { defaultSort: { order: 1 } });

export const listEducation = crud.list;
export const getEducation = crud.getOne;
export const createEducation = crud.create;
export const updateEducation = crud.update;
export const deleteEducation = crud.remove;
