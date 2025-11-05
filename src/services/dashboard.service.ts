import api from '../lib/axios'

const dashboardService = {
  // Récupérer toutes les statistiques du dashboard
  getStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  // Récupérer les statistiques par période
  getStatsByPeriod: async (startDate: string, endDate: string) => {
    const response = await api.get('/dashboard/stats', {
      params: { start_date: startDate, end_date: endDate }
    });
    return response.data;
  },

  // Récupérer les rendez-vous récents
  getRecentAppointments: async (limit: number = 10) => {
    const response = await api.get(`/dashboard/appointments/recent?limit=${limit}`);
    return response.data;
  },

  // Récupérer les produits les plus vendus
  getTopProducts: async (limit: number = 5) => {
    const response = await api.get(`/dashboard/products/top?limit=${limit}`);
    return response.data;
  },

  // Récupérer les clientes fidèles
  getTopClients: async (limit: number = 10) => {
    const response = await api.get(`/dashboard/clients/top?limit=${limit}`);
    return response.data;
  },

  // Récupérer l'évolution des revenus
  getRevenueChart: async (period: 'week' | 'month' | 'year') => {
    const response = await api.get(`/dashboard/revenue?period=${period}`);
    return response.data;
  }
};

export default dashboardService;