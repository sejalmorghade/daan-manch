import api from './api';

export const complaintService = {
  createComplaint: (formData) =>
    api.post('/complaints', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  getMyComplaints: (params) => api.get('/complaints/my-complaints', { params }),
  getAllComplaintsAdmin: (params) => api.get('/complaints/admin/all', { params }),
  getComplaintById: (complaintId) => api.get(`/complaints/${complaintId}`),
  updateStatus: (complaintId, payload) => api.patch(`/complaints/${complaintId}/status`, payload),
  getAttachmentUrl: (complaintId) => `${api.defaults.baseURL}/complaints/${complaintId}/attachment`
};
