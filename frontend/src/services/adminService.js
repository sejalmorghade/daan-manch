import api from './api';

export const adminService = {
  getDashboard: () => api.get('/admin/dashboard'),
  listUsers: (params) => api.get('/admin/users', { params }),
  getUserDetails: (userId) => api.get(`/admin/users/${userId}`),
  updateUserStatus: (userId, accountStatus) =>
    api.patch(`/admin/users/${userId}/status`, { accountStatus }),
  monitorDonations: (params) => api.get('/admin/donations', { params }),
  getReports: () => api.get('/admin/reports'),
  getProfile: () => api.get('/admin/profile'),
  updateProfile: (payload) => api.put('/admin/profile', payload)
};
