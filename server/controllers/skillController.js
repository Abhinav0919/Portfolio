import Skill from '../models/Skill.js';
import createCrudController from './crudControllerFactory.js';

const crud = createCrudController(Skill, { defaultSort: { category: 1, order: 1 } });

export const listSkills = crud.list;
export const getSkill = crud.getOne;
export const createSkill = crud.create;
export const updateSkill = crud.update;
export const deleteSkill = crud.remove;
