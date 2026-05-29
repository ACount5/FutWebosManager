import api from './api';

const cartaService = {
  getAll: async () => {
    const response = await api.get('/cartas');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/cartas/${id}`);
    return response.data;
  },
  create: async (carta, jugadorId) => {
    const payload = jugadorId !== undefined ? { ...carta, jugadorId } : carta;
    const response = await api.post('/cartas', payload);
    return response.data;
  },
  update: async (id, carta, jugadorId) => {
    const payload = jugadorId !== undefined ? { ...carta, jugadorId } : carta;
    const response = await api.put(`/cartas/${id}`, payload);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/cartas/${id}`);
    return response.data;
  },
  getTestResults: async () => {
    const response = await api.get('/test-results');
    return response.data;
  }
};

export default cartaService;
