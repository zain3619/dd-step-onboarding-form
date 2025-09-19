import api from './api';

export const profileService = {
  createProfile: async (profileData) => {
    try {
      const response = await api.post('/api/resource/Clients', profileData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  generateOTP: async (email, purpose) => {
    try {
      const response = await api.post('/api/method/frappe.auth.generate_otp', {
        email,
        purpose
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  verifyOTP: async (email, otp, purpose) => {
    try {
      const response = await api.post('/api/method/frappe.auth.verify_otp', {
        email,
        otp,
        purpose
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getProfile: async () => {
    try {
      const response = await api.get('/api/method/frappe.auth.get_profile');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};