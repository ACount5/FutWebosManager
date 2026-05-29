import api from './api';

const jugadorService = {
  getAll: async () => {
    const response = await api.get('/jugadores');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/jugadores/${id}`);
    return response.data;
  },
  create: async (jugador) => {
    const response = await api.post('/jugadores', jugador);
    return response.data;
  },
  update: async (id, jugador) => {
    const response = await api.put(`/jugadores/${id}`, jugador);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/jugadores/${id}`);
    return response.data;
  }
};

export default jugadorService;
