import Certification from '../models/Certification.js';
import createCrudController from './crudControllerFactory.js';

const crud = createCrudController(Certification, { defaultSort: { order: 1 } });

export const listCertifications = crud.list;
export const getCertification = crud.getOne;
export const createCertification = crud.create;
export const updateCertification = crud.update;
export const deleteCertification = crud.remove;
