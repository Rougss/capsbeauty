import api from '../lib/axios'

interface Service {
  id?: number;
  name: string;
  description?: string;
  price: number;
  duration: number; // en minutes
  category?: string;
}

const serviceService = {
  // Récupérer tous les services
  getAll: async () => {
    const response = await api.get('/services');
    return response.data;
  },

  // Récupérer un service par ID
  getById: async (id: number) => {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },

  // Créer un nouveau service
  create: async (data: Service) => {
    const response = await api.post('/services', data);
    return response.data;
  },

  // Mettre à jour un service
  update: async (id: number, data: Partial<Service>) => {
    const response = await api.put(`/services/${id}`, data);
    return response.data;
  },

  // Supprimer un service
  delete: async (id: number) => {
    const response = await api.delete(`/services/${id}`);
    return response.data;
  },

  // Rechercher des services
  search: async (query: string) => {
    const response = await api.get(`/services/search?q=${query}`);
    return response.data;
  },

  // Récupérer les services par catégorie
  getByCategory: async (category: string) => {
    const response = await api.get(`/services?category=${category}`);
    return response.data;
  },

  // Récupérer les services les plus populaires
  getPopular: async (limit: number = 5) => {
    const response = await api.get(`/services/popular?limit=${limit}`);
    return response.data;
  }
};

export default serviceService;