import api from '../lib/axios'

interface Appointment {
  id?: number;
  client_id: number;
  service_id?: number;
  appointment_date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}

const appointmentService = {
  // Récupérer tous les rendez-vous
  getAll: async () => {
    const response = await api.get('/appointments');
    return response.data;
  },

  // Récupérer un rendez-vous par ID
  getById: async (id: number) => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  // Créer un nouveau rendez-vous
  create: async (data: Appointment) => {
    const response = await api.post('/appointments', data);
    return response.data;
  },

  // Mettre à jour un rendez-vous
  update: async (id: number, data: Partial<Appointment>) => {
    const response = await api.put(`/appointments/${id}`, data);
    return response.data;
  },

  // Supprimer un rendez-vous
  delete: async (id: number) => {
    const response = await api.delete(`/appointments/${id}`);
    return response.data;
  },

  // Changer le statut d'un rendez-vous
  updateStatus: async (id: number, status: string) => {
    const response = await api.patch(`/appointments/${id}/status`, { status });
    return response.data;
  },

  // Récupérer les rendez-vous par date
  getByDate: async (date: string) => {
    const response = await api.get(`/appointments?date=${date}`);
    return response.data;
  },

  // Récupérer les rendez-vous à venir
  getUpcoming: async () => {
    const response = await api.get('/appointments/upcoming');
    return response.data;
  }
};

export default appointmentService;