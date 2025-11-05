import api from '../lib/axios'

interface Client {
  id?: number;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
  avatar?: string;
}

const clientService = {
  // Récupérer toutes les clientes
  getAll: async () => {
    const response = await api.get('/clients');
    return response.data;
  },

  // Récupérer une cliente par ID
  getById: async (id: number) => {
    const response = await api.get(`/clients/${id}`);
    return response.data;
  },

  // Créer une nouvelle cliente
  create: async (data: Client) => {
    const response = await api.post('/clients', data);
    return response.data;
  },

  // Mettre à jour une cliente
  update: async (id: number, data: Partial<Client>) => {
    const response = await api.put(`/clients/${id}`, data);
    return response.data;
  },

  // Supprimer une cliente
  delete: async (id: number) => {
    const response = await api.delete(`/clients/${id}`);
    return response.data;
  },

  // Rechercher des clientes
  search: async (query: string) => {
    const response = await api.get(`/clients/search?q=${query}`);
    return response.data;
  }
};

export default clientService;