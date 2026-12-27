import api from './api';

export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (payload) => api.put('/users/profile', payload),
  changePassword: (payload) => api.put('/users/password', payload),
  getAddresses: () => api.get('/users/addresses'),
  addAddress: (payload) => api.post('/users/addresses', payload),
  updateAddress: (addressId, payload) => api.put(`/users/addresses/${addressId}`, payload),
  deleteAddress: (addressId) => api.delete(`/users/addresses/${addressId}`),
  updateReminders: (payload) => api.put('/users/reminders', payload),
  getEligibleRecipients: (params) => api.get('/users/recipients', { params })
};
