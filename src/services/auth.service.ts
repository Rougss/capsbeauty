import api from '../lib/axios';

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone: string;
  salon_name?: string;
  address?: string;
}

interface AuthResponse {
  user: any;
  token: string;
  token_type?: string;
}

const authService = {
  // Connexion
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      console.log('🔐 Tentative de connexion...');
      console.log('📤 Données envoyées:', credentials);
      
      const response = await api.post('/login', credentials);
      
      console.log('✅ Réponse reçue:', response.data);
      console.log('📊 Status:', response.status);
      
      return response.data;
    } catch (error: any) {
      console.error('❌ ERREUR COMPLÈTE:', error);
      console.error('📊 Status:', error.response?.status);
      console.error('📄 Données:', error.response?.data);
      console.error('🔗 URL:', error.config?.url);
      console.error('📤 Body envoyé:', error.config?.data);
      
      throw error;
    }
  },

  // Inscription
  register: async (data: RegisterData): Promise<AuthResponse> => {
    try {
      console.log('📝 Tentative d\'inscription...');
      console.log('📤 Données envoyées:', data);
      
      const response = await api.post('/register', data);
      
      console.log('✅ Réponse reçue:', response.data);
      console.log('📊 Status:', response.status);
      
      return response.data;
    } catch (error: any) {
      console.error('❌ ERREUR COMPLÈTE:', error);
      console.error('📊 Status:', error.response?.status);
      console.error('📄 Données:', error.response?.data);
      console.error('🔗 URL:', error.config?.url);
      console.error('📤 Body envoyé:', error.config?.data);
      
      throw error;
    }
  },

  // Déconnexion
  logout: async (): Promise<void> => {
    try {
      await api.post('/logout');
      console.log('✅ Déconnexion réussie');
    } catch (error: any) {
      console.error('❌ Erreur de déconnexion:', error);
    }
  },

  // Récupérer l'utilisateur connecté
  getCurrentUser: async () => {
    try {
      const response = await api.get('/me');
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur récupération utilisateur:', error);
      throw error;
    }
  },

  // Mettre à jour le profil
  updateProfile: async (data: any) => {
    try {
      console.log('📝 Mise à jour du profil...');
      console.log('📤 Type de données:', data instanceof FormData ? 'FormData' : 'JSON');
      
      let response;
      
      if (data instanceof FormData) {
        // Pour FormData avec fichiers, utiliser POST avec _method=PUT
        data.append('_method', 'PUT');
        
        response = await api.post('/profile', data, {
          headers: {
            'Content-Type': 'multipart/form-data',
          }
        });
      } else {
        // Pour JSON simple, utiliser PUT directement
        response = await api.put('/profile', data);
      }
      
      console.log('✅ Réponse complète:', response.data);
      console.log('✅ Utilisateur retourné:', response.data.user);
      
      // Le backend retourne { message, user }
      return response.data.user;
    } catch (error: any) {
      console.error('❌ Erreur mise à jour profil:', error);
      console.error('📊 Status:', error.response?.status);
      console.error('📄 Données:', error.response?.data);
      console.error('📄 Message:', error.response?.data?.message);
      console.error('📄 Erreurs:', error.response?.data?.errors);
      throw error;
    }
  }
};

export default authService;