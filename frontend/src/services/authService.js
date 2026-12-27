import api, { ensureCsrfToken } from './api';

export const authService = {
  initCsrf: () => ensureCsrfToken(),
  registerDonor: (payload) => api.post('/auth/register/donor', payload),
  registerNgo: (formData) =>
    api.post('/auth/register/ngo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  registerBeneficiary: (formData) =>
    api.post('/auth/register/beneficiary', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  login: (payload) => api.post('/auth/login', payload),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me')
};
