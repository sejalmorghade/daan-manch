import api from './api';

export const feedbackService = {
  submitFeedback: (payload) => api.post('/feedback', payload),
  getMyFeedback: () => api.get('/feedback/my-feedback'),
  getAllFeedbackAdmin: (params) => api.get('/feedback/admin/all', { params })
};
