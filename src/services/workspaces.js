import api from './api';

// Workspace API
export const workspaceAPI = {
  getAll: async () => {
    const response = await api.get('/workspaces/');
    return response.data;
  },

  getOne: async (id) => {
    const response = await api.get(`/workspaces/${id}/`);
    return response.data;
  },

  create: async (workspaceData) => {
    const response = await api.post('/workspaces/', workspaceData);
    return response.data;
  },

  update: async (id, workspaceData) => {
    const response = await api.put(`/workspaces/${id}/`, workspaceData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/workspaces/${id}/`);
    return response.data;
  },
};

// Project API
export const projectAPI = {
  getAll: async () => {
    const response = await api.get('/projects/');
    return response.data;
  },

  getOne: async (id) => {
    const response = await api.get(`/projects/${id}/`);
    return response.data;
  },

  create: async (projectData) => {
    const response = await api.post('/projects/', projectData);
    return response.data;
  },

  update: async (id, projectData) => {
    const response = await api.put(`/projects/${id}/`, projectData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/projects/${id}/`);
    return response.data;
  },
};

// Entry API
export const entryAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/entries/', { params });
    return response.data;
  },

  getOne: async (id) => {
    const response = await api.get(`/entries/${id}/`);
    return response.data;
  },

  getToday: async () => {
    const response = await api.get('/entries/today/');
    return response.data;
  },

  getThisWeek: async () => {
    const response = await api.get('/entries/this_week/');
    return response.data;
  },

  getThisMonth: async () => {
    const response = await api.get('/entries/this_month/');
    return response.data;
  },

  create: async (entryData) => {
    const response = await api.post('/entries/', entryData);
    return response.data;
  },

  update: async (id, entryData) => {
    const response = await api.put(`/entries/${id}/`, entryData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/entries/${id}/`);
    return response.data;
  },
};

