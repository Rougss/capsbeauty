import api from '../lib/axios'

interface Message {
  id?: number;
  client_id: number;
  message: string;
  type: 'reminder' | 'promotion' | 'custom';
  scheduled_at?: string;
  status?: 'draft' | 'scheduled' | 'sent';
}

const messageService = {
  // Récupérer tous les messages
  getAll: async () => {
    const response = await api.get('/messages');
    return response.data;
  },

  // Récupérer un message par ID
  getById: async (id: number) => {
    const response = await api.get(`/messages/${id}`);
    return response.data;
  },

  // Créer un nouveau message
  create: async (data: Message) => {
    const response = await api.post('/messages', data);
    return response.data;
  },

  // Mettre à jour un message
  update: async (id: number, data: Partial<Message>) => {
    const response = await api.put(`/messages/${id}`, data);
    return response.data;
  },

  // Supprimer un message
  delete: async (id: number) => {
    const response = await api.delete(`/messages/${id}`);
    return response.data;
  },

  // Envoyer un message immédiatement
  send: async (id: number) => {
    const response = await api.post(`/messages/${id}/send`);
    return response.data;
  },

  // Récupérer les messages par statut
  getByStatus: async (status: 'draft' | 'scheduled' | 'sent') => {
    const response = await api.get(`/messages?status=${status}`);
    return response.data;
  },

  // Envoyer un message à plusieurs clientes
  sendBulk: async (clientIds: number[], message: string, type: string) => {
    const response = await api.post('/messages/bulk', {
      client_ids: clientIds,
      message,
      type
    });
    return response.data;
  }
};

export default messageService;