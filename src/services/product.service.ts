import api from '../lib/axios'

interface Product {
  id?: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  image?: string;
  category?: string;
}

const productService = {
  // Récupérer tous les produits
  getAll: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  // Récupérer un produit par ID
  getById: async (id: number) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Créer un nouveau produit
  create: async (data: Product) => {
    const response = await api.post('/products', data);
    return response.data;
  },

  // Mettre à jour un produit
  update: async (id: number, data: Partial<Product>) => {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  // Supprimer un produit
  delete: async (id: number) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },

  // Rechercher des produits
  search: async (query: string) => {
    const response = await api.get(`/products/search?q=${query}`);
    return response.data;
  },

  // Mettre à jour le stock
  updateStock: async (id: number, stock: number) => {
    const response = await api.patch(`/products/${id}/stock`, { stock });
    return response.data;
  }
};

export default productService;