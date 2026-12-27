import api from './api';

export const verificationService = {
  getOwnStatus: () => api.get('/verifications/status'),
  resubmitDocuments: (formData) =>
    api.post('/verifications/documents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  listNgos: (params) => api.get('/verifications/ngos', { params }),
  listBeneficiaries: (params) => api.get('/verifications/beneficiaries', { params }),
  getNgoDetails: (userId) => api.get(`/verifications/ngos/${userId}`),
  getBeneficiaryDetails: (userId) => api.get(`/verifications/beneficiaries/${userId}`),
  approveNgo: (userId) => api.patch(`/verifications/ngos/${userId}/approve`),
  rejectNgo: (userId, reason) => api.patch(`/verifications/ngos/${userId}/reject`, { reason }),
  suspendNgo: (userId, reason) => api.patch(`/verifications/ngos/${userId}/suspend`, { reason }),
  approveBeneficiary: (userId) => api.patch(`/verifications/beneficiaries/${userId}/approve`),
  rejectBeneficiary: (userId, reason) =>
    api.patch(`/verifications/beneficiaries/${userId}/reject`, { reason }),
  suspendBeneficiary: (userId, reason) =>
    api.patch(`/verifications/beneficiaries/${userId}/suspend`, { reason }),
  getDocumentUrl: (userId, docId) =>
    `${api.defaults.baseURL}/verifications/documents/${userId}/${docId}`
};
