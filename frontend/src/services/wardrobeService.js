import api from './api';

export const wardrobeService = {
  async getItems(params = {}) {
    const response = await api.get('/wardrobe', { params });
    return response.data;
  },

  async createItem(itemData) {
    const response = await api.post('/wardrobe', itemData);
    return response.data;
  },

  async updateItem(id, itemData) {
    const response = await api.put(`/wardrobe/${id}`, itemData);
    return response.data;
  },

  async deleteItem(id) {
    const response = await api.delete(`/wardrobe/${id}`);
    return response.data;
  }
};
