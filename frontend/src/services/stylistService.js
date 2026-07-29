import api from './api';

export const stylistService = {
  async generateOutfit(payload) {
    const response = await api.post('/stylist/generate', payload);
    return response.data;
  },

  async chat(message, context = null) {
    const response = await api.post('/stylist/chat', { message, context });
    return response.data;
  },

  async getSavedOutfits() {
    const response = await api.get('/outfits');
    return response.data;
  },

  async saveOutfit(outfitData) {
    const response = await api.post('/outfits', outfitData);
    return response.data;
  },

  async toggleFavorite(outfitId) {
    const response = await api.post(`/outfits/${outfitId}/favorite`);
    return response.data;
  },

  async deleteOutfit(outfitId) {
    const response = await api.delete(`/outfits/${outfitId}`);
    return response.data;
  }
};
