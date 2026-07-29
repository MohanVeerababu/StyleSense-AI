import api from './api';

export const authService = {
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.access_token) {
      localStorage.setItem('stylesense_token', response.data.access_token);
      localStorage.setItem('stylesense_user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async register(userData) {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  async googleLogin(idToken, email, name, picture) {
    const response = await api.post('/auth/google', {
      id_token: idToken,
      email,
      name,
      picture
    });
    if (response.data.access_token) {
      localStorage.setItem('stylesense_token', response.data.access_token);
      localStorage.setItem('stylesense_user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async forgotPassword(email) {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(token, newPassword) {
    const response = await api.post('/auth/reset-password', { token, new_password: newPassword });
    return response.data;
  },

  async getCurrentUser() {
    const response = await api.get('/auth/me');
    return response.data;
  },

  async updateProfile(profileData) {
    const response = await api.put('/users/profile', profileData);
    if (response.data) {
      localStorage.setItem('stylesense_user', JSON.stringify(response.data));
    }
    return response.data;
  },

  logout() {
    localStorage.removeItem('stylesense_token');
    localStorage.removeItem('stylesense_user');
  }
};
