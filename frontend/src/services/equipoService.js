import api from './api';

const equipoService = {
  getAll: async () => {
    const response = await api.get('/equipos');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/equipos/${id}`);
    return response.data;
  },
  create: async (equipo) => {
    const response = await api.post('/equipos', equipo);
    return response.data;
  },
  update: async (id, equipo) => {
    const response = await api.put(`/equipos/${id}`, equipo);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/equipos/${id}`);
    return response.data;
  }
};

export default equipoService;
