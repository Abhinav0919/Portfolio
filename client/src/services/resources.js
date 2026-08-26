import api from './api.js';

export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  me: () => api.get('/auth/me', { auth: true }),
};

function crudApi(resource) {
  return {
    list: () => api.get(`/${resource}`),
    get: (id) => api.get(`/${resource}/${id}`),
    create: (payload) => api.post(`/${resource}`, payload, { auth: true }),
    update: (id, payload) => api.put(`/${resource}/${id}`, payload, { auth: true }),
    remove: (id) => api.delete(`/${resource}/${id}`, { auth: true }),
  };
}

export const projectsApi = {
  ...crudApi('projects'),
  getBySlug: (slug) => api.get(`/projects/slug/${slug}`),
};
export const skillsApi = crudApi('skills');
export const educationApi = crudApi('education');
export const certificationsApi = crudApi('certifications');

export const messagesApi = {
  send: (payload) => api.post('/messages', payload),
  list: () => api.get('/messages', { auth: true }),
  markRead: (id, read = true) => api.patch(`/messages/${id}/read`, { read }, { auth: true }),
  remove: (id) => api.delete(`/messages/${id}`, { auth: true }),
};

export const settingsApi = {
  get: () => api.get('/settings'),
  update: (payload) => api.put('/settings', payload, { auth: true }),
};
