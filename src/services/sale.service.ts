import api from '../lib/axios';

interface Sale {
  id?: number;
  type: 'service' | 'product';
  client_id?: number;
  service_id?: number;
  product_id?: number;
  appointment_id?: number;
  amount: number;
  quantity: number;
  total?: number;
  payment_method: 'cash' | 'wave' | 'orange_money' | 'bank_transfer' | 'other';
  notes?: string;
  sale_date: string;
}

const saleService = {
  // Récupérer toutes les ventes
  getAll: async (filters?: any) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/sales${params ? '?' + params : ''}`);
    return response.data;
  },

  // Récupérer une vente par ID
  getById: async (id: number) => {
    const response = await api.get(`/sales/${id}`);
    return response.data;
  },

  // Créer une nouvelle vente
  create: async (data: Sale) => {
    const response = await api.post('/sales', data);
    return response.data;
  },

  // Mettre à jour une vente
  update: async (id: number, data: Partial<Sale>) => {
    const response = await api.put(`/sales/${id}`, data);
    return response.data;
  },

  // Supprimer une vente
  delete: async (id: number) => {
    const response = await api.delete(`/sales/${id}`);
    return response.data;
  },

  // Récupérer les statistiques
  getStats: async () => {
    const response = await api.get('/sales/stats/summary');
    return response.data;
  },
};

export default saleService;